/**
 * @file Interactive Case Study Architecture Explorer
 * @description Lightweight, zero-dependency controller for native SVG + HTML
 * system architecture and analytics data-flow diagrams. All core prose and
 * diagram SVG markup remain readable without JavaScript.
 */

const STATUS_LABELS = {
  verified: { text: 'Verified in repo', className: 'cs-pill cs-pill--verified' },
  reported: { text: 'Owner-reported / docs', className: 'cs-pill cs-pill--reported' },
  historical: { text: 'Historical (docs only)', className: 'cs-pill cs-pill--reported' },
  proposed: { text: 'Proposed improvement', className: 'cs-pill cs-pill--proposed' }
};

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
}

function renderInspector(inspectorEl, data, nodeId, labelMap) {
  if (!inspectorEl || !data) return;

  const header = createEl('div', 'arch-inspector-header');
  const title = createEl('h3', 'arch-inspector-title', data.title || nodeId);
  header.appendChild(title);

  const badgeInfo = STATUS_LABELS[data.status] || STATUS_LABELS.verified;
  header.appendChild(createEl('span', badgeInfo.className, badgeInfo.text));

  const resp = createEl('p', '', data.responsibility || '');

  const meta = createEl('div', 'arch-inspector-meta');
  const addField = (label, value) => {
    if (!value) return;
    const item = createEl('div');
    item.appendChild(createEl('p', 'arch-inspector-label', label));
    item.appendChild(createEl('p', 'arch-inspector-value', value));
    meta.appendChild(item);
  };

  addField('Technology', data.tech);
  addField('Inputs', data.inputs);
  addField('Outputs', data.outputs);

  if (Array.isArray(data.links) && data.links.length) {
    const names = data.links.map((id) => labelMap.get(id) || id).join(' • ');
    addField('Connected Components', names);
  }

  const nodesToMount = [header, resp, meta];
  if (data.note) {
    const note = createEl('p', 'arch-hint', data.note);
    nodesToMount.push(note);
  }

  inspectorEl.replaceChildren(...nodesToMount);
}

function initExplorer(root) {
  if (!root || root.dataset.archInitialized === 'true') return () => {};
  root.dataset.archInitialized = 'true';
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[data-panel]'));

  // Parse embedded JSON specification safely (authored statically in page HTML)
  const specEl = root.querySelector('script[type="application/json"][data-arch-spec]');
  let spec = {};
  if (specEl) {
    try {
      spec = JSON.parse(specEl.textContent || '{}');
    } catch {
      spec = {};
    }
  }

  const panelControllers = new Map();

  panels.forEach((panel) => {
    const panelKey = panel.dataset.panel;
    const panelSpec = (spec && spec[panelKey]) || {};
    const nodeSpecs = panelSpec.nodes || {};
    const inspectorEl = panel.querySelector('[data-arch-inspector]');
    const svg = panel.querySelector('svg.arch-svg');
    const nodes = Array.from(panel.querySelectorAll('.arch-node[data-node-id]'));
    const edges = Array.from(panel.querySelectorAll('.arch-edge[data-from][data-to]'));
    const chipBar = panel.querySelector('[data-arch-chips]');

    const labelMap = new Map();
    nodes.forEach((n) => {
      const id = n.dataset.nodeId;
      const title = nodeSpecs[id]?.title || n.querySelector('.arch-node-title')?.textContent?.trim() || id;
      labelMap.set(id, title);
    });

    // Build connected adjacency from SVG edges
    const adjacency = new Map();
    edges.forEach((edge) => {
      const from = edge.dataset.from;
      const to = edge.dataset.to;
      if (!adjacency.has(from)) adjacency.set(from, new Set());
      if (!adjacency.has(to)) adjacency.set(to, new Set());
      adjacency.get(from).add(to);
      adjacency.get(to).add(from);
    });

    const chips = new Map();

    function selectNode(nodeId) {
      if (!nodeId) return;
      const connected = adjacency.get(nodeId) || new Set();

      nodes.forEach((n) => {
        const id = n.dataset.nodeId;
        const isSelected = id === nodeId;
        const isNeighbor = connected.has(id);
        n.classList.toggle('is-selected', isSelected);
        n.classList.toggle('is-connected', !isSelected && isNeighbor);
        n.classList.toggle('is-dimmed', !isSelected && !isNeighbor);
        n.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });

      edges.forEach((edge) => {
        const active = edge.dataset.from === nodeId || edge.dataset.to === nodeId;
        edge.classList.toggle('is-active', active);
        edge.classList.toggle('is-dimmed', !active);
        const marker = edge.dataset.markerBase;
        if (marker) {
          edge.setAttribute('marker-end', active ? `url(#${marker}-active)` : `url(#${marker})`);
        }
      });

      chips.forEach((chipBtn, id) => {
        chipBtn.setAttribute('aria-pressed', id === nodeId ? 'true' : 'false');
      });

      const base = nodeSpecs[nodeId] || { title: labelMap.get(nodeId) || nodeId };
      const enriched = {
        ...base,
        links: Array.from(connected)
      };
      renderInspector(inspectorEl, enriched, nodeId, labelMap);
    }

    // Wire accessible SVG node buttons
    nodes.forEach((node) => {
      const id = node.dataset.nodeId;
      node.setAttribute('role', 'button');
      node.setAttribute('tabindex', '0');
      node.setAttribute('aria-pressed', 'false');
      if (!node.getAttribute('aria-label')) {
        node.setAttribute('aria-label', `Inspect ${labelMap.get(id) || id}`);
      }
      node.addEventListener('click', () => selectNode(id));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectNode(id);
        }
      });
    });

    // Save initial marker IDs so active edge arrows recolor cleanly
    edges.forEach((edge) => {
      const m = edge.getAttribute('marker-end');
      if (m) {
        const match = m.match(/url\(#([^)]+)\)/);
        if (match) edge.dataset.markerBase = match[1];
      }
    });

    // Build keyboard-friendly chip bar for easy mobile/keyboard selection
    if (chipBar && nodes.length) {
      const frag = document.createDocumentFragment();
      nodes.forEach((node) => {
        const id = node.dataset.nodeId;
        const btn = createEl('button', 'arch-chip', labelMap.get(id) || id);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', 'false');
        btn.addEventListener('click', () => selectNode(id));
        chips.set(id, btn);
        frag.appendChild(btn);
      });
      chipBar.replaceChildren(frag);
    }

    // Select default component for immediate clarity
    const defaultId = panelSpec.defaultNode || (nodes[0] && nodes[0].dataset.nodeId);
    if (defaultId && svg) {
      selectNode(defaultId);
    }

    panelControllers.set(panelKey, { selectNode });
  });

  // Tab switching (if multiple views/flows exist)
  if (tabs.length > 0 && panels.length > 0) {
    const activateTab = (targetTab, shouldFocus = false) => {
      const targetKey = targetTab.dataset.targetPanel;
      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.setAttribute('aria-selected', selected ? 'true' : 'false');
        tab.setAttribute('tabindex', selected ? '0' : '-1');
      });
      panels.forEach((panel) => {
        panel.hidden = panel.dataset.panel !== targetKey;
      });
      if (shouldFocus) targetTab.focus();
    };

    tabs.forEach((tab, idx) => {
      tab.setAttribute('tabindex', tab.getAttribute('aria-selected') === 'true' ? '0' : '-1');
      tab.addEventListener('click', () => activateTab(tab, false));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          activateTab(tabs[nextIdx], true);
        }
      });
    });
  }
  return () => {
    delete root.dataset.archInitialized;
  };
}

export function initCaseStudyExplorers(container = document) {
  const cleanups = [];
  const explorers = container.querySelectorAll('[data-arch-explorer]');
  explorers.forEach((root) => cleanups.push(initExplorer(root)));
  return () => {
    cleanups.forEach((fn) => fn());
  };
}

if (typeof document !== 'undefined' && !window.__coolMjPjaxManagedImport) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initCaseStudyExplorers(document), { once: true });
  } else {
    initCaseStudyExplorers(document);
  }
}
