// ============================================================================
// GLOBAL MUSIC PLAYER - Persistent Across Pages
// ============================================================================

import { error as logError, info } from './utils/logger.js';

const STATE_EXPIRY_MS = 3600000; // 1 hour
const DEFAULT_VOLUME = 0.7;

/**
 * Clamp a numeric value to [min, max], returning fallback for non-finite inputs.
 */
function clampNumber(value, min, max, fallback) {
    const num = Number(value);
    if (!Number.isFinite(num)) return fallback;
    return Math.max(min, Math.min(max, num));
}

/**
 * MusicPlayerState - Manages persistent state across page navigation
 * Stores: song index, playback position, volume, playing status, widget state
 */
class MusicPlayerState {
    constructor() {
        this.storageKey = 'musicPlayerState';
        this.autosaveInterval = null;
    }

    /**
     * Save current state to localStorage
     */
    save(state) {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify({
                ...state,
                timestamp: Date.now()
            }));
        } catch (err) {
            logError('Failed to save music state:', err);
        }
    }

    /**
     * Load and validate state from localStorage
     */
    load(songCount) {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (!stored) return null;

            const state = JSON.parse(stored);
            if (!state || typeof state !== 'object') {
                this.clear();
                return null;
            }

            if (typeof state.timestamp !== 'number' || !Number.isFinite(state.timestamp)) {
                this.clear();
                return null;
            }

            const timeSinceUpdate = Date.now() - state.timestamp;
            if (timeSinceUpdate < 0 || timeSinceUpdate > STATE_EXPIRY_MS) {
                this.clear();
                return null;
            }

            const rawIndex = Number.isInteger(state.currentSongIndex) ? state.currentSongIndex : 0;
            const currentSongIndex = Math.max(0, Math.min(rawIndex, Math.max(0, songCount - 1)));

            return {
                currentSongIndex,
                currentTime: clampNumber(state.currentTime, 0, Number.MAX_SAFE_INTEGER, 0),
                volume: clampNumber(state.volume, 0, 1, DEFAULT_VOLUME),
                isPlaying: Boolean(state.isPlaying),
                isExpanded: Boolean(state.isExpanded),
                isPlaylistOpen: Boolean(state.isPlaylistOpen)
            };
        } catch (err) {
            logError('Failed to load music state:', err);
            return null;
        }
    }

    /**
     * Clear saved state
     */
    clear() {
        try {
            localStorage.removeItem(this.storageKey);
        } catch (err) {
            logError('Failed to clear music state:', err);
        }
    }

    /**
     * Start periodic autosave (every 2 seconds while playing)
     */
    startAutosave(callback) {
        this.stopAutosave();
        this.autosaveInterval = setInterval(callback, 2000);
    }

    /**
     * Stop periodic autosave
     */
    stopAutosave() {
        if (this.autosaveInterval) {
            clearInterval(this.autosaveInterval);
            this.autosaveInterval = null;
        }
    }
}

// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. EXISTING PLAYLIST (preserved pending permanent audio-source decision) ---
    const SONGS = [
        {
            title: "Middle of the Night",
            artist: "Elley Duhé",
            audioUrl: "https://aac.saavncdn.com/087/9bd48e744c7f9ffb2e14f610b3e78600_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/087/MIDDLE-OF-THE-NIGHT-English-2020-20200210192336-500x500.jpg"
        },
        {
            title: "Blinding Lights",
            artist: "The Weeknd",
            audioUrl: "https://aac.saavncdn.com/820/5ddb9a79a5218f85ca9bef170f3a461d_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/820/Blinding-Lights-English-2020-20200912094411-500x500.jpg"
        },
        {
            title: "Play Date (Lofi)",
            artist: "Melanie Martinez",
            audioUrl: "https://aac.saavncdn.com/312/79d702abbee7e2b0322a1d725b8fe6e7_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/312/Play-Date-Lofi-English-2021-20230404222554-500x500.jpg"
        },
        {
            title: "Love Nwantiti",
            artist: "CKay",
            audioUrl: "https://aac.saavncdn.com/519/65616191585b60c8c71a49f753c30acc_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/519/CKay-The-First-English-2019-20190910210730-500x500.jpg"
        },
        {
            title: "In The End",
            artist: "Tommee Profitt, Fleurie, Jung Youth",
            audioUrl: "https://aac.saavncdn.com/374/81e63b2e25f1e577abd9878f1c26f734_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/374/In-The-End-English-2019-20250424112507-500x500.jpg"
        },
        {
            title: "MONTERO (Call Me By Your Name)",
            artist: "Lil Nas X",
            audioUrl: "https://aac.saavncdn.com/440/921db55319dc02000ded4efbfdb31153_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/440/MONTERO-English-2021-20210914233101-500x500.jpg"
        },
        {
            title: "Far From Home (The Raven)",
            artist: "Sam Tinnesz",
            audioUrl: "https://aac.saavncdn.com/490/8815b2b2adb1bcf481c241649a95f53c_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/490/Far-From-Home-The-Raven--English-2018-20180424081138-500x500.jpg"
        },
        {
            title: "Die With A Smile",
            artist: "Lady Gaga, Bruno Mars",
            audioUrl: "https://aac.saavncdn.com/060/05bb6ae7a01edcbd8e0d859d2fa1d83d_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/060/Die-With-A-Smile-English-2024-20240816103634-500x500.jpg"
        },
        {
            title: "Annihilate (From 'Spider-Man: Across the Spider-Verse')",
            artist: "Metro Boomin, Swae Lee, Lil Wayne, Offset",
            audioUrl: "https://aac.saavncdn.com/393/0e1fd5cfe1a8ef52b66b9205c0d372cc_320.mp4",
            albumArtUrl: "https://c.saavncdn.com/393/METRO-BOOMIN-PRESENTS-SPIDER-MAN-ACROSS-THE-SPIDER-VERSE-SOUNDTRACK-FROM-AND-INSPIRED-BY-THE-MOTION-PICTURE-English-2023-20230602103409-500x500.jpg"
        }
    ];

    // --- 2. CACHE DOM ELEMENTS ---
    const corsAudio = document.getElementById('audio-player');
    const widget = document.getElementById('music-widget');

    if (!corsAudio || !widget) return;

    // Separate untainted <audio> element for non-CORS fallback so a track that
    // lacks CORS headers is never routed through a MediaElementAudioSourceNode
    // (which permanently silences tainted cross-origin media elements).
    let nativeAudio = null;
    let activeAudio = corsAudio;
    let boundAudio = null;

    function getNativeAudio() {
        if (!nativeAudio) {
            nativeAudio = document.createElement('audio');
            nativeAudio.id = 'audio-player-native-fallback';
            nativeAudio.preload = 'metadata';
            nativeAudio.hidden = true;
            widget.insertAdjacentElement('beforebegin', nativeAudio);
        }
        return nativeAudio;
    }

    const albumArtCollapsed = document.getElementById('album-art-collapsed');
    const albumArtExpanded = document.getElementById('album-art-expanded');
    const songTitleCollapsed = document.getElementById('song-title-collapsed');
    const songTitleExpanded = document.getElementById('song-title-expanded');
    const songArtistExpanded = document.getElementById('song-artist-expanded');

    const playPauseBtnCollapsed = document.getElementById('play-pause-collapsed');
    const playPauseBtnExpanded = document.getElementById('play-pause-expanded');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const expandBtn = document.getElementById('expand-btn');
    const collapseBtn = document.getElementById('collapse-btn');
    const playlistBtn = document.getElementById('playlist-btn');
    const closePlaylistBtn = document.getElementById('close-playlist-btn');
    const playlistView = document.getElementById('playlist-view');
    const playlistContainer = document.getElementById('playlist-container');

    const progressContainer = document.getElementById('progress-container');
    const waveformEl = progressContainer?.querySelector('.waveform') || null;
    const waveformProgress = document.getElementById('waveform-progress');
    const currentTimeEl = document.getElementById('current-time');
    const durationEl = document.getElementById('duration');
    const volumeSlider = document.getElementById('volume-slider');

    // --- 2b. LIGHTWEIGHT CANVAS VISUALIZATION & WEB AUDIO STATE ---
    const reducedMotionQuery = window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext || null;

    const WAVE_POINTS = 40;

    let canvas = null;
    let ctx = null;
    let audioCtx = null;
    let analyser = null;
    let sourceNode = null;
    let freqData = null;
    let smoothedWave = null;
    let smoothedWaveSecondary = null;
    let analysisAvailable = false;
    let corsAttemptedForTrack = false;
    let corsFallbackForTrack = false;
    let wantPlayAfterFallback = false;
    let rafId = null;

    if (waveformEl) {
        canvas = document.createElement('canvas');
        canvas.className = 'waveform-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        waveformEl.appendChild(canvas);
        waveformEl.classList.add('waveform--canvas-active');
        waveformEl.dataset.vizMode = 'progress';
        ctx = canvas.getContext('2d');
    }

    function isLightMode() {
        return document.body.classList.contains('light-mode');
    }

    function prefersReducedMotion() {
        return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
    }

    function sizeCanvas() {
        if (!canvas || !waveformEl || !ctx) return { width: 0, height: 0 };
        const rect = waveformEl.getBoundingClientRect();
        const width = Math.max(0, Math.round(rect.width));
        const height = Math.max(0, Math.round(rect.height));
        if (!width || !height) return { width: 0, height: 0 };

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round(width * dpr);
        const targetH = Math.round(height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { width, height };
    }

    function initAudioAnalysis() {
        if (!AudioCtx || activeAudio !== corsAudio || corsFallbackForTrack || !corsAttemptedForTrack) {
            analysisAvailable = false;
            updateVizModeAttr();
            return;
        }
        try {
            if (!audioCtx) {
                audioCtx = new AudioCtx();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume().catch(() => {});
            }
            if (!sourceNode) {
                sourceNode = audioCtx.createMediaElementSource(corsAudio);
                analyser = audioCtx.createAnalyser();
                analyser.fftSize = 256;
                analyser.smoothingTimeConstant = 0.78;
                sourceNode.connect(analyser);
                analyser.connect(audioCtx.destination);
                freqData = new Uint8Array(analyser.frequencyBinCount);
                smoothedWave = new Float32Array(WAVE_POINTS);
                smoothedWaveSecondary = new Float32Array(WAVE_POINTS);
            }
            analysisAvailable = Boolean(analyser);
        } catch (err) {
            logError('Web Audio analysis unavailable, falling back to progress display:', err);
            analysisAvailable = false;
        }
        updateVizModeAttr();
    }

    function updateVizModeAttr() {
        if (!waveformEl) return;
        const live = analysisAvailable && activeAudio === corsAudio && isPlaying && !prefersReducedMotion() && !corsFallbackForTrack;
        waveformEl.dataset.vizMode = live ? 'live' : 'progress';
        waveformEl.dataset.audioPath = activeAudio === corsAudio
            ? (analysisAvailable && !corsFallbackForTrack ? 'cors-webaudio' : 'cors-pending')
            : 'native-fallback';
    }

    function getProgressRatio() {
        const d = activeAudio.duration;
        const t = activeAudio.currentTime;
        if (!Number.isFinite(d) || d <= 0 || !Number.isFinite(t) || t <= 0) return 0;
        return Math.max(0, Math.min(1, t / d));
    }

    function traceSmoothWave(points) {
        if (points.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length - 1; i++) {
            const xc = (points[i].x + points[i + 1].x) / 2;
            const yc = (points[i].y + points[i + 1].y) / 2;
            ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }
        const last = points[points.length - 1];
        ctx.lineTo(last.x, last.y);
    }

    function getWaveYAtX(points, x, fallbackY) {
        if (!points.length) return fallbackY;
        if (x <= points[0].x) return points[0].y;
        const last = points[points.length - 1];
        if (x >= last.x) return last.y;
        const span = last.x - points[0].x;
        if (span <= 0) return fallbackY;
        const scaled = ((x - points[0].x) / span) * (points.length - 1);
        const idx = Math.floor(scaled);
        const frac = scaled - idx;
        const p0 = points[idx];
        const p1 = points[Math.min(points.length - 1, idx + 1)];
        return p0.y + (p1.y - p0.y) * frac;
    }

    function drawLightFluidWave(width, height, progress, live) {
        const midY = height * 0.52;
        const maxAmp = Math.max(10, height * 0.36);
        const bottomY = height - 4;
        const playedX = width * progress;
        const points = [];

        if (live && analyser && freqData && smoothedWave) {
            analyser.getByteFrequencyData(freqData);
            const usableBins = Math.max(WAVE_POINTS, Math.floor(freqData.length * 0.68));
            // Phase is driven strictly by real playback time so motion halts naturally when paused
            const phase = (Number.isFinite(activeAudio.currentTime) ? activeAudio.currentTime : 0) * 5.2;

            for (let i = 0; i < WAVE_POINTS; i++) {
                const u = i / (WAVE_POINTS - 1);
                // Smoothly interpolate genuine audio frequency energy at each point along the curve
                const binPos = u * (usableBins - 1);
                const b0 = Math.floor(binPos);
                const b1 = Math.min(usableBins - 1, b0 + 1);
                const frac = binPos - b0;
                const rawEnergy = ((freqData[b0] * (1 - frac) + freqData[b1] * frac) / 255);
                // Spatial blend with gentle edge taper so the ribbon meets the edges peacefully
                const edgeTaper = Math.sin(u * Math.PI);
                smoothedWave[i] = smoothedWave[i] * 0.55 + rawEnergy * 0.45;
                const displacement = Math.sin(u * Math.PI * 6 - phase) * smoothedWave[i] * (0.25 + 0.75 * edgeTaper);

                points.push({
                    x: u * width,
                    y: midY + Math.max(-1, Math.min(1, displacement * 1.15)) * maxAmp
                });
            }
        } else {
            // Honest calm flat line when paused, reduced-motion, or analysis unavailable
            if (smoothedWave) smoothedWave.fill(0);
            for (let i = 0; i < WAVE_POINTS; i++) {
                points.push({
                    x: (i / (WAVE_POINTS - 1)) * width,
                    y: midY
                });
            }
        }

        ctx.save();
        ctx.shadowBlur = 0;

        // Subtle translucent gradient beneath the full live wave (slightly richer teal shading)
        if (live) {
            const faintFill = ctx.createLinearGradient(0, midY - maxAmp, 0, bottomY);
            faintFill.addColorStop(0, 'rgba(17, 153, 158, 0.22)');
            faintFill.addColorStop(1, 'rgba(17, 153, 158, 0.04)');
            traceSmoothWave(points);
            ctx.lineTo(width, bottomY);
            ctx.lineTo(0, bottomY);
            ctx.closePath();
            ctx.fillStyle = faintFill;
            ctx.fill();
        }

        // Full unplayed wave / flat calm track stroke
        traceSmoothWave(points);
        ctx.strokeStyle = live ? 'rgba(17, 153, 158, 0.30)' : 'rgba(61, 74, 73, 0.26)';
        ctx.lineWidth = live ? 1.6 : 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Played portion clipped to exact track progress with slightly deeper teal-to-aqua fill & stroke
        if (playedX > 0.5) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, playedX, height);
            ctx.clip();

            if (live) {
                const playedFill = ctx.createLinearGradient(0, midY - maxAmp, 0, bottomY);
                playedFill.addColorStop(0, 'rgba(13, 122, 126, 0.36)');
                playedFill.addColorStop(1, 'rgba(17, 153, 158, 0.08)');
                traceSmoothWave(points);
                ctx.lineTo(width, bottomY);
                ctx.lineTo(0, bottomY);
                ctx.closePath();
                ctx.fillStyle = playedFill;
                ctx.fill();
            }

            const playedStroke = ctx.createLinearGradient(0, 0, Math.max(width * 0.4, playedX), 0);
            playedStroke.addColorStop(0, '#11999e');
            playedStroke.addColorStop(1, '#30e3cb');
            traceSmoothWave(points);
            ctx.strokeStyle = playedStroke;
            ctx.lineWidth = live ? 2.2 : 2.6;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
            ctx.restore();
        }

        // Crisp minimal playhead dot riding the wave at the exact playback position
        const headX = Math.max(4, Math.min(width - 4, playedX));
        const headY = getWaveYAtX(points, headX, midY);
        ctx.fillStyle = '#0d7a7e';
        ctx.beginPath();
        ctx.arc(headX, headY, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.restore();
    }

    function drawDarkDualSilkWave(width, height, progress, live) {
        const midY = height * 0.52;
        const maxAmp = Math.max(10, height * 0.36);
        const bottomY = height - 4;
        const playedX = width * progress;
        const primaryPoints = [];
        const secondaryPoints = [];

        if (live && analyser && freqData && smoothedWave && smoothedWaveSecondary) {
            analyser.getByteFrequencyData(freqData);
            const usableBins = Math.max(WAVE_POINTS, Math.floor(freqData.length * 0.68));
            // Phase is driven strictly by playback time so motion halts naturally when paused
            const phase = (Number.isFinite(activeAudio.currentTime) ? activeAudio.currentTime : 0) * 4.8;

            for (let i = 0; i < WAVE_POINTS; i++) {
                const u = i / (WAVE_POINTS - 1);
                const binPos = u * (usableBins - 1);
                const b0 = Math.floor(binPos);
                const b1 = Math.min(usableBins - 1, b0 + 1);
                const frac = binPos - b0;
                const rawEnergy = (freqData[b0] * (1 - frac) + freqData[b1] * frac) / 255;

                // Mirror slightly broader frequency spread for the secondary silk layer
                const secPos = (1 - u) * (usableBins - 1) * 0.85;
                const s0 = Math.floor(secPos);
                const s1 = Math.min(usableBins - 1, s0 + 1);
                const sFrac = secPos - s0;
                const secEnergy = (freqData[s0] * (1 - sFrac) + freqData[s1] * sFrac) / 255;

                const edgeTaper = Math.sin(u * Math.PI);
                smoothedWave[i] = smoothedWave[i] * 0.54 + rawEnergy * 0.46;
                smoothedWaveSecondary[i] = smoothedWaveSecondary[i] * 0.62 + secEnergy * 0.38;

                const primaryDisp = Math.sin(u * Math.PI * 5.2 - phase) * smoothedWave[i] * (0.24 + 0.76 * edgeTaper);
                const secondaryDisp = Math.sin(u * Math.PI * 4.0 + phase * 0.72 + 1.35) * smoothedWaveSecondary[i] * (0.20 + 0.80 * edgeTaper) * 0.78;

                primaryPoints.push({
                    x: u * width,
                    y: midY + Math.max(-1, Math.min(1, primaryDisp * 1.15)) * maxAmp
                });
                secondaryPoints.push({
                    x: u * width,
                    y: midY + Math.max(-1, Math.min(1, secondaryDisp * 1.05)) * maxAmp
                });
            }
        } else {
            if (smoothedWave) smoothedWave.fill(0);
            if (smoothedWaveSecondary) smoothedWaveSecondary.fill(0);
            for (let i = 0; i < WAVE_POINTS; i++) {
                const x = (i / (WAVE_POINTS - 1)) * width;
                primaryPoints.push({ x, y: midY });
                secondaryPoints.push({ x, y: midY });
            }
        }

        ctx.save();
        ctx.shadowBlur = 0;

        // Subtle translucent silk fills beneath the full unplayed waves when live
        if (live) {
            const secUnplayedFill = ctx.createLinearGradient(0, midY - maxAmp, 0, bottomY);
            secUnplayedFill.addColorStop(0, 'rgba(0, 217, 255, 0.08)');
            secUnplayedFill.addColorStop(1, 'rgba(10, 25, 47, 0.01)');
            traceSmoothWave(secondaryPoints);
            ctx.lineTo(width, bottomY);
            ctx.lineTo(0, bottomY);
            ctx.closePath();
            ctx.fillStyle = secUnplayedFill;
            ctx.fill();

            const priUnplayedFill = ctx.createLinearGradient(0, midY - maxAmp, 0, bottomY);
            priUnplayedFill.addColorStop(0, 'rgba(100, 255, 218, 0.09)');
            priUnplayedFill.addColorStop(1, 'rgba(10, 25, 47, 0.01)');
            traceSmoothWave(primaryPoints);
            ctx.lineTo(width, bottomY);
            ctx.lineTo(0, bottomY);
            ctx.closePath();
            ctx.fillStyle = priUnplayedFill;
            ctx.fill();
        }

        // Unplayed delicate strokes (or calm flat track when paused/fallback)
        if (live) {
            traceSmoothWave(secondaryPoints);
            ctx.strokeStyle = 'rgba(0, 217, 255, 0.22)';
            ctx.lineWidth = 1.3;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
        }

        traceSmoothWave(primaryPoints);
        ctx.strokeStyle = live ? 'rgba(100, 255, 218, 0.24)' : 'rgba(136, 146, 176, 0.28)';
        ctx.lineWidth = live ? 1.6 : 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();

        // Played layered silk waves clipped cleanly to exact full-track progress
        if (playedX > 0.5) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, playedX, height);
            ctx.clip();

            if (live) {
                const secPlayedFill = ctx.createLinearGradient(0, midY - maxAmp, 0, bottomY);
                secPlayedFill.addColorStop(0, 'rgba(0, 217, 255, 0.16)');
                secPlayedFill.addColorStop(1, 'rgba(10, 25, 47, 0.02)');
                traceSmoothWave(secondaryPoints);
                ctx.lineTo(width, bottomY);
                ctx.lineTo(0, bottomY);
                ctx.closePath();
                ctx.fillStyle = secPlayedFill;
                ctx.fill();

                traceSmoothWave(secondaryPoints);
                ctx.strokeStyle = 'rgba(0, 217, 255, 0.58)';
                ctx.lineWidth = 1.5;
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';
                ctx.shadowColor = 'rgba(0, 217, 255, 0.30)';
                ctx.shadowBlur = 3;
                ctx.stroke();

                const priPlayedFill = ctx.createLinearGradient(0, midY - maxAmp, 0, bottomY);
                priPlayedFill.addColorStop(0, 'rgba(100, 255, 218, 0.22)');
                priPlayedFill.addColorStop(1, 'rgba(0, 217, 255, 0.03)');
                traceSmoothWave(primaryPoints);
                ctx.lineTo(width, bottomY);
                ctx.lineTo(0, bottomY);
                ctx.closePath();
                ctx.shadowBlur = 0;
                ctx.fillStyle = priPlayedFill;
                ctx.fill();
            }

            const priStroke = ctx.createLinearGradient(0, 0, Math.max(width * 0.4, playedX), 0);
            priStroke.addColorStop(0, '#64ffda');
            priStroke.addColorStop(1, '#00d9ff');
            traceSmoothWave(primaryPoints);
            ctx.strokeStyle = priStroke;
            ctx.lineWidth = live ? 2.1 : 2.5;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.shadowColor = live ? 'rgba(100, 255, 218, 0.35)' : 'transparent';
            ctx.shadowBlur = live ? 3.5 : 0;
            ctx.stroke();
            ctx.restore();
        }

        // Crisp restrained playhead dot riding the primary silk wave
        const headX = Math.max(4, Math.min(width - 4, playedX));
        const headY = getWaveYAtX(primaryPoints, headX, midY);
        ctx.shadowColor = live ? 'rgba(100, 255, 218, 0.45)' : 'transparent';
        ctx.shadowBlur = live ? 3.5 : 0;
        ctx.fillStyle = '#64ffda';
        ctx.beginPath();
        ctx.arc(headX, headY, 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function renderVisualizationFrame() {
        if (!canvas || !ctx) return;
        const { width, height } = sizeCanvas();
        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);
        const progress = getProgressRatio();
        const live = analysisAvailable && activeAudio === corsAudio && isPlaying && !prefersReducedMotion() && !corsFallbackForTrack;

        if (isLightMode()) {
            drawLightFluidWave(width, height, progress, live);
        } else {
            drawDarkDualSilkWave(width, height, progress, live);
        }
    }

    function stopVisualizationLoop() {
        if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    function shouldAnimate() {
        return (
            Boolean(canvas && ctx) &&
            isPlaying &&
            widget.classList.contains('expanded') &&
            !document.hidden &&
            !prefersReducedMotion() &&
            analysisAvailable &&
            activeAudio === corsAudio &&
            !corsFallbackForTrack
        );
    }

    function syncVisualizationLoop() {
        updateVizModeAttr();
        if (shouldAnimate()) {
            if (rafId !== null) return;
            const tick = () => {
                if (!shouldAnimate()) {
                    rafId = null;
                    renderVisualizationFrame();
                    return;
                }
                renderVisualizationFrame();
                rafId = requestAnimationFrame(tick);
            };
            rafId = requestAnimationFrame(tick);
        } else {
            stopVisualizationLoop();
            renderVisualizationFrame();
        }
    }

    // --- 3. STATE & PERSISTENCE ---
    const stateManager = new MusicPlayerState();
    let currentSongIndex = 0;
    let isPlaying = false;
    let hasAudioError = false;
    let pendingSeekTime = null;

    function formatTime(seconds) {
        if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
        const totalSecs = Math.floor(seconds);
        const minutes = Math.floor(totalSecs / 60);
        const secs = totalSecs % 60;
        return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
    }

    function setPlayButtonState(playing) {
        const iconClass = playing ? 'bx bx-pause' : 'bx bx-play';
        const label = playing ? 'Pause audio' : 'Play audio';

        [playPauseBtnCollapsed, playPauseBtnExpanded].forEach((btn) => {
            if (!btn) return;
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = iconClass;
            } else {
                const newIcon = document.createElement('i');
                newIcon.className = iconClass;
                btn.replaceChildren(newIcon);
            }
            btn.setAttribute('aria-label', label);
            btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
            btn.setAttribute('title', playing ? 'Pause' : 'Play');
        });
    }

    function setPlayingUI(playing) {
        isPlaying = playing;
        widget.classList.toggle('playing', playing);
        setPlayButtonState(playing);
        syncVisualizationLoop();
        renderPlaylist();
    }

    function setWidgetExpanded(expanded) {
        widget.classList.toggle('expanded', expanded);
        if (!expanded) {
            widget.classList.remove('playlist-open');
            if (playlistBtn) playlistBtn.setAttribute('aria-expanded', 'false');
        }
        if (expandBtn) expandBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        syncVisualizationLoop();
    }

    function updatePlaylistBounds() {
        if (!playlistView) return;
        const isMobile = window.matchMedia ? window.matchMedia('(max-width: 767px)').matches : window.innerWidth <= 767;
        if (!isMobile || !widget.classList.contains('playlist-open')) {
            playlistView.classList.remove('playlist-view--compact');
            playlistView.style.removeProperty('--playlist-max-height');
            return;
        }

        const vh = window.innerHeight || document.documentElement.clientHeight || 600;
        const topGap = 10;
        const betweenGap = 12;
        const widgetBottom = 78;
        let topLimit = topGap;

        const consentBanner = document.getElementById('cool-mj-consent-banner');
        if (consentBanner && !consentBanner.hidden) {
            const bannerRect = consentBanner.getBoundingClientRect();
            if (bannerRect.height > 0 && bannerRect.top < vh * 0.5) {
                topLimit = Math.max(topLimit, Math.ceil(bannerRect.bottom) + topGap);
            }
        }

        // Compute resting expanded top from layout height (immune to mid-transition transforms)
        const expandedView = widget.querySelector('.expanded-view');
        const expandedHeight = expandedView ? (expandedView.offsetHeight || 295) : 295;
        const restingExpandedTop = vh - widgetBottom - expandedHeight;
        const spaceAboveExpanded = Math.floor(restingExpandedTop - betweenGap - topLimit);

        if (spaceAboveExpanded >= 190) {
            playlistView.classList.remove('playlist-view--compact');
            playlistView.style.setProperty('--playlist-max-height', `${spaceAboveExpanded}px`);
        } else {
            const compactSpace = Math.max(160, Math.floor(vh - widgetBottom - topLimit));
            playlistView.classList.add('playlist-view--compact');
            playlistView.style.setProperty('--playlist-max-height', `${compactSpace}px`);
        }
    }

    function setPlaylistOpen(open) {
        widget.classList.toggle('playlist-open', open);
        if (playlistBtn) playlistBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        updatePlaylistBounds();
        if (open) {
            requestAnimationFrame(updatePlaylistBounds);
        }
    }

    function updateSeekAria(current, duration) {
        if (!progressContainer) return;
        const safeDur = Number.isFinite(duration) && duration > 0 ? Math.floor(duration) : 0;
        const safeCur = safeDur > 0 ? Math.floor(clampNumber(current, 0, safeDur, 0)) : 0;
        progressContainer.setAttribute('aria-valuemin', '0');
        progressContainer.setAttribute('aria-valuemax', String(safeDur));
        progressContainer.setAttribute('aria-valuenow', String(safeCur));
        progressContainer.setAttribute('aria-valuetext', `${formatTime(safeCur)} of ${formatTime(safeDur)}`);
    }

    function updateTimeDisplay(current, duration) {
        if (currentTimeEl) currentTimeEl.textContent = formatTime(current);
        if (durationEl) durationEl.textContent = formatTime(duration);
        updateSeekAria(current, duration);
    }

    function unbindAudioEvents(el) {
        if (!el) return;
        el.removeEventListener('timeupdate', handleTimeUpdate);
        el.removeEventListener('loadedmetadata', handleLoadedMetadata);
        el.removeEventListener('ended', handleEnded);
        el.removeEventListener('play', handleAudioPlay);
        el.removeEventListener('pause', handleAudioPause);
        el.removeEventListener('error', handleAudioError);
    }

    function bindAudioEvents(el) {
        if (!el || boundAudio === el) return;
        unbindAudioEvents(boundAudio);
        boundAudio = el;
        el.addEventListener('timeupdate', handleTimeUpdate);
        el.addEventListener('loadedmetadata', handleLoadedMetadata);
        el.addEventListener('ended', handleEnded);
        el.addEventListener('play', handleAudioPlay);
        el.addEventListener('pause', handleAudioPause);
        el.addEventListener('error', handleAudioError);
    }

    function detachElement(el) {
        if (!el) return;
        unbindAudioEvents(el);
        if (boundAudio === el) boundAudio = null;
        try { el.pause(); } catch {}
        if (el.hasAttribute('src')) {
            el.removeAttribute('src');
            try { el.load(); } catch {}
        }
    }

    function loadSong(song, allowCors = true, preservePosition = false) {
        if (!song) return;
        hasAudioError = false;

        const savedVolume = volumeSlider
            ? clampNumber(Number(volumeSlider.value) / 100, 0, 1, DEFAULT_VOLUME)
            : clampNumber(activeAudio.volume, 0, 1, DEFAULT_VOLUME);
        if (preservePosition) {
            const cur = clampNumber(activeAudio.currentTime, 0, Number.MAX_SAFE_INTEGER, 0);
            if (cur > 0) pendingSeekTime = cur;
        } else {
            wantPlayAfterFallback = false;
        }

        if (allowCors && AudioCtx) {
            if (nativeAudio) detachElement(nativeAudio);
            activeAudio = corsAudio;
            activeAudio.crossOrigin = 'anonymous';
            corsAttemptedForTrack = true;
            corsFallbackForTrack = false;
        } else {
            detachElement(corsAudio);
            activeAudio = getNativeAudio();
            activeAudio.removeAttribute('crossorigin');
            corsAttemptedForTrack = false;
            corsFallbackForTrack = true;
            analysisAvailable = false;
        }

        bindAudioEvents(activeAudio);
        try {
            activeAudio.volume = savedVolume;
        } catch {
            // Read-only volume on some mobile browsers
        }
        activeAudio.src = song.audioUrl;

        const artAlt = `${song.title} album art`;
        if (albumArtCollapsed) {
            albumArtCollapsed.src = song.albumArtUrl;
            albumArtCollapsed.alt = artAlt;
        }
        if (albumArtExpanded) {
            albumArtExpanded.src = song.albumArtUrl;
            albumArtExpanded.alt = artAlt;
        }
        if (songTitleCollapsed) {
            songTitleCollapsed.textContent = `${song.title} • ${song.artist}`;
        }
        if (songTitleExpanded) {
            songTitleExpanded.textContent = song.title;
        }
        if (songArtistExpanded) {
            songArtistExpanded.textContent = song.artist;
        }

        updateTimeDisplay(pendingSeekTime || 0, 0);
        if (waveformProgress) {
            waveformProgress.style.clipPath = 'inset(0 100% 0 0)';
        }
        if (smoothedWave) smoothedWave.fill(0);
        if (smoothedWaveSecondary) smoothedWaveSecondary.fill(0);
        updateVizModeAttr();
        renderVisualizationFrame();

        renderPlaylist();
    }

    function fallbackToNativeAudio(resumePlay) {
        const currentSong = SONGS[currentSongIndex];
        if (!currentSong || corsFallbackForTrack) return false;
        wantPlayAfterFallback = false;
        info('Switching track to native playback fallback (CORS unavailable for Web Audio analysis)');
        loadSong(currentSong, false, true);
        if (resumePlay) {
            playSong();
        }
        return true;
    }

    function playSong() {
        const currentSong = SONGS[currentSongIndex];
        if (!currentSong) return;

        if (hasAudioError) {
            loadSong(currentSong, !corsFallbackForTrack, true);
        }

        wantPlayAfterFallback = true;
        const attemptAudio = activeAudio;
        const playPromise = attemptAudio.play();
        if (playPromise && typeof playPromise.then === 'function') {
            playPromise
                .then(() => {
                    if (activeAudio !== attemptAudio) return;
                    hasAudioError = false;
                    wantPlayAfterFallback = false;
                    // Connect Web Audio only AFTER playback succeeds with CORS enabled
                    initAudioAnalysis();
                    setPlayingUI(true);
                    stateManager.startAutosave(saveState);
                })
                .catch((err) => {
                    if (activeAudio !== attemptAudio) return;
                    if (err && err.name === 'NotAllowedError') {
                        wantPlayAfterFallback = false;
                        setPlayingUI(false);
                        stateManager.stopAutosave();
                        info('Autoplay blocked - click play to start audio');
                        return;
                    }
                    // If CORS-enabled element failed (including when sourceNode was
                    // already created by a previous CORS-compatible track), switch to
                    // the separate untainted native <audio> element so audio is audible.
                    if (corsAttemptedForTrack && !corsFallbackForTrack) {
                        fallbackToNativeAudio(true);
                        return;
                    }
                    wantPlayAfterFallback = false;
                    setPlayingUI(false);
                    stateManager.stopAutosave();
                    logError('Audio Playback Error:', err);
                    showPlaybackUnavailable();
                });
        } else {
            wantPlayAfterFallback = false;
            setPlayingUI(true);
            stateManager.startAutosave(saveState);
        }
    }

    function pauseSong() {
        wantPlayAfterFallback = false;
        activeAudio.pause();
        setPlayingUI(false);
        stateManager.stopAutosave();
        saveState();
    }

    function showPlaybackUnavailable() {
        hasAudioError = true;
        wantPlayAfterFallback = false;
        setPlayingUI(false);
        stateManager.stopAutosave();
        if (songArtistExpanded) {
            songArtistExpanded.textContent = 'Audio unavailable';
        }
    }

    function togglePlayPause(e) {
        if (e) e.stopPropagation();
        if (isPlaying && !activeAudio.paused) {
            pauseSong();
        } else {
            playSong();
        }
    }

    function prevSong() {
        pendingSeekTime = null;
        currentSongIndex = (currentSongIndex - 1 + SONGS.length) % SONGS.length;
        loadSong(SONGS[currentSongIndex]);
        saveState();
        playSong();
    }

    function nextSong() {
        pendingSeekTime = null;
        currentSongIndex = (currentSongIndex + 1) % SONGS.length;
        loadSong(SONGS[currentSongIndex]);
        saveState();
        playSong();
    }

    function getCurrentState() {
        const safeTime = clampNumber(activeAudio.currentTime, 0, Number.MAX_SAFE_INTEGER, 0);
        const safeVolume = clampNumber(activeAudio.volume, 0, 1, DEFAULT_VOLUME);
        return {
            currentSongIndex,
            currentTime: safeTime,
            volume: safeVolume,
            isPlaying,
            isExpanded: widget.classList.contains('expanded'),
            isPlaylistOpen: widget.classList.contains('playlist-open')
        };
    }

    function saveState() {
        stateManager.save(getCurrentState());
    }

    function restoreState() {
        const savedState = stateManager.load(SONGS.length);
        if (!savedState) return false;

        currentSongIndex = savedState.currentSongIndex;
        pendingSeekTime = savedState.currentTime > 0 ? savedState.currentTime : null;
        loadSong(SONGS[currentSongIndex]);

        const volPercent = Math.round(savedState.volume * 100);
        if (volumeSlider) {
            volumeSlider.value = String(volPercent);
        }
        applyVolume(volPercent);

        setWidgetExpanded(savedState.isExpanded);
        setPlaylistOpen(savedState.isExpanded && savedState.isPlaylistOpen);

        // Respect browser autoplay policies: never autoplay without user permission
        setPlayingUI(false);
        return true;
    }

    function updateProgress() {
        const duration = activeAudio.duration;
        const currentTime = activeAudio.currentTime;
        const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
        const safeCurrent = clampNumber(currentTime, 0, safeDuration || Number.MAX_SAFE_INTEGER, 0);

        if (waveformProgress) {
            const pct = safeDuration > 0 ? (safeCurrent / safeDuration) * 100 : 0;
            waveformProgress.style.clipPath = `inset(0 ${Math.max(0, Math.min(100, 100 - pct))}% 0 0)`;
        }
        updateTimeDisplay(safeCurrent, safeDuration);
        if (rafId === null) {
            renderVisualizationFrame();
        }
    }

    function seekToTime(targetTime) {
        const duration = activeAudio.duration;
        if (!Number.isFinite(duration) || duration <= 0) return;
        const clamped = Math.max(0, Math.min(targetTime, duration));
        try {
            activeAudio.currentTime = clamped;
        } catch {
            return;
        }
        updateProgress();
    }

    function setProgressFromClientX(clientX) {
        if (!progressContainer) return;
        const rect = progressContainer.getBoundingClientRect();
        if (!rect.width) return;
        const duration = activeAudio.duration;
        if (!Number.isFinite(duration) || duration <= 0) return;

        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        seekToTime(ratio * duration);
    }

    let isSeeking = false;
    function handleSeekKeydown(e) {
        const duration = activeAudio.duration;
        if (!Number.isFinite(duration) || duration <= 0) return;
        const step = e.shiftKey ? 15 : 5;
        const current = clampNumber(activeAudio.currentTime, 0, duration, 0);

        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            seekToTime(current + step);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            seekToTime(current - step);
        } else if (e.key === 'Home') {
            e.preventDefault();
            seekToTime(0);
        } else if (e.key === 'End') {
            e.preventDefault();
            seekToTime(duration);
        }
    }

    function applyVolume(rawPercent) {
        const percent = clampNumber(rawPercent, 0, 100, DEFAULT_VOLUME * 100);
        try {
            activeAudio.volume = percent / 100;
        } catch {
            // Some mobile browsers (e.g., iOS Safari) treat audio.volume as read-only
        }
        if (volumeSlider) {
            volumeSlider.value = String(Math.round(percent));
            volumeSlider.style.background = `linear-gradient(to right, var(--widget-accent-color) ${percent}%, var(--slider-track-color) ${percent}%)`;
            volumeSlider.setAttribute('aria-valuenow', String(Math.round(percent)));
            volumeSlider.setAttribute('aria-valuetext', `${Math.round(percent)}%`);
        }
    }

    function renderPlaylist() {
        if (!playlistContainer) return;
        const fragment = document.createDocumentFragment();

        SONGS.forEach((song, index) => {
            const isActive = index === currentSongIndex;
            const songEl = document.createElement('div');
            songEl.className = isActive ? 'playlist-song active' : 'playlist-song';
            songEl.setAttribute('role', 'button');
            songEl.setAttribute('tabindex', '0');
            if (isActive) songEl.setAttribute('aria-current', 'true');

            const img = document.createElement('img');
            img.src = song.albumArtUrl;
            img.alt = `${song.title} album art`;
            img.className = 'playlist-album-art';

            const infoWrap = document.createElement('div');
            infoWrap.className = 'playlist-song-info';

            const titleEl = document.createElement('p');
            titleEl.className = 'playlist-title';
            titleEl.textContent = song.title;

            const artistEl = document.createElement('p');
            artistEl.className = 'playlist-artist';
            artistEl.textContent = song.artist;

            infoWrap.append(titleEl, artistEl);
            songEl.append(img, infoWrap);

            if (isActive && isPlaying) {
                const playingIcon = document.createElement('i');
                playingIcon.className = 'bx bx-volume-full playlist-playing-icon';
                playingIcon.setAttribute('aria-hidden', 'true');
                songEl.appendChild(playingIcon);
            }

            const selectTrack = () => {
                pendingSeekTime = null;
                currentSongIndex = index;
                loadSong(SONGS[currentSongIndex]);
                setPlaylistOpen(false);
                saveState();
                playSong();
            };

            songEl.addEventListener('click', selectTrack);
            songEl.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectTrack();
                }
            });

            fragment.appendChild(songEl);
        });

        playlistContainer.replaceChildren(fragment);
    }

    // --- 4. EVENT LISTENERS ---
    const debouncedSave = (() => {
        let timeout;
        return () => {
            clearTimeout(timeout);
            timeout = setTimeout(saveState, 300);
        };
    })();

    if (playPauseBtnCollapsed) playPauseBtnCollapsed.addEventListener('click', togglePlayPause);
    if (playPauseBtnExpanded) playPauseBtnExpanded.addEventListener('click', togglePlayPause);
    if (prevBtn) prevBtn.addEventListener('click', prevSong);
    if (nextBtn) nextBtn.addEventListener('click', nextSong);

    if (expandBtn) {
        expandBtn.setAttribute('role', 'button');
        expandBtn.setAttribute('tabindex', '0');
        expandBtn.setAttribute('aria-label', 'Expand music player');
        expandBtn.setAttribute('aria-expanded', widget.classList.contains('expanded') ? 'true' : 'false');
        expandBtn.addEventListener('click', () => {
            setWidgetExpanded(true);
            if (collapseBtn) collapseBtn.focus();
            debouncedSave();
        });
        expandBtn.addEventListener('keydown', (e) => {
            if (e.target !== expandBtn) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setWidgetExpanded(true);
                if (collapseBtn) collapseBtn.focus();
                debouncedSave();
            }
        });
    }
    if (collapseBtn) {
        collapseBtn.addEventListener('click', () => {
            setWidgetExpanded(false);
            if (expandBtn) expandBtn.focus();
            debouncedSave();
        });
    }
    if (playlistBtn) {
        playlistBtn.setAttribute('aria-expanded', widget.classList.contains('playlist-open') ? 'true' : 'false');
        playlistBtn.addEventListener('click', () => {
            setPlaylistOpen(!widget.classList.contains('playlist-open'));
            debouncedSave();
        });
    }
    if (closePlaylistBtn) {
        closePlaylistBtn.addEventListener('click', () => {
            setPlaylistOpen(false);
            if (playlistBtn) playlistBtn.focus();
            debouncedSave();
        });
    }
    widget.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && widget.classList.contains('playlist-open')) {
            e.preventDefault();
            setPlaylistOpen(false);
            if (playlistBtn) playlistBtn.focus();
            debouncedSave();
        }
    });

    function handleTimeUpdate(e) {
        if (e && e.target !== activeAudio) return;
        updateProgress();
    }

    function handleLoadedMetadata(e) {
        if (e && e.target !== activeAudio) return;
        if (pendingSeekTime !== null && Number.isFinite(activeAudio.duration) && activeAudio.duration > 0) {
            const clamped = Math.max(0, Math.min(pendingSeekTime, activeAudio.duration));
            try {
                activeAudio.currentTime = clamped;
            } catch {
                // Ignore seek errors before audio is seekable
            }
            pendingSeekTime = null;
        }
        updateTimeDisplay(activeAudio.currentTime, activeAudio.duration);
        renderVisualizationFrame();
    }

    function handleEnded(e) {
        if (e && e.target !== activeAudio) return;
        nextSong();
    }

    function handleAudioPlay(e) {
        if (e && e.target !== activeAudio) return;
        if (!isPlaying) setPlayingUI(true);
        stateManager.startAutosave(saveState);
    }

    function handleAudioPause(e) {
        if (e && e.target !== activeAudio) return;
        if (isPlaying) setPlayingUI(false);
        stateManager.stopAutosave();
        saveState();
    }

    function handleAudioError(e) {
        if (e && e.target !== activeAudio) return;
        if (!activeAudio.getAttribute('src')) return;
        // Safe CORS fallback: if a track fails while crossOrigin='anonymous' is set
        // (even after a prior CORS-compatible track bound sourceNode to corsAudio),
        // switch to the separate untainted native <audio> element so playback is
        // never permanently silenced by a MediaElementAudioSourceNode.
        if (corsAttemptedForTrack && !corsFallbackForTrack) {
            fallbackToNativeAudio(wantPlayAfterFallback);
            return;
        }
        showPlaybackUnavailable();
    }

    // React to theme, visibility, resize, consent banner, and reduced-motion changes
    if (typeof MutationObserver !== 'undefined') {
        const themeObserver = new MutationObserver(() => {
            renderVisualizationFrame();
        });
        themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

        const consentObserver = new MutationObserver(() => {
            if (widget.classList.contains('playlist-open')) {
                updatePlaylistBounds();
            }
        });
        const attachConsentObserver = (banner) => {
            if (banner) {
                consentObserver.observe(banner, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
                if (typeof ResizeObserver !== 'undefined') {
                    const consentResizeObserver = new ResizeObserver(() => {
                        if (widget.classList.contains('playlist-open')) {
                            updatePlaylistBounds();
                        }
                    });
                    consentResizeObserver.observe(banner);
                }
            }
        };
        const existingBanner = document.getElementById('cool-mj-consent-banner');
        if (existingBanner) {
            attachConsentObserver(existingBanner);
        } else {
            const bodyChildObserver = new MutationObserver(() => {
                const banner = document.getElementById('cool-mj-consent-banner');
                if (banner) {
                    attachConsentObserver(banner);
                    bodyChildObserver.disconnect();
                    if (widget.classList.contains('playlist-open')) {
                        updatePlaylistBounds();
                    }
                }
            });
            bodyChildObserver.observe(document.body, { childList: true });
        }
    }
    document.addEventListener('visibilitychange', syncVisualizationLoop);
    window.addEventListener('resize', () => {
        renderVisualizationFrame();
        updatePlaylistBounds();
    });
    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
        reducedMotionQuery.addEventListener('change', syncVisualizationLoop);
    }

    if (progressContainer) {
        progressContainer.setAttribute('role', 'slider');
        progressContainer.setAttribute('tabindex', '0');
        progressContainer.setAttribute('aria-label', 'Seek audio position');
        updateSeekAria(0, 0);

        progressContainer.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            isSeeking = true;
            if (typeof progressContainer.setPointerCapture === 'function') {
                try { progressContainer.setPointerCapture(e.pointerId); } catch {}
            }
            setProgressFromClientX(e.clientX);
        });
        progressContainer.addEventListener('pointermove', (e) => {
            if (!isSeeking) return;
            setProgressFromClientX(e.clientX);
        });
        const stopSeeking = (e) => {
            if (!isSeeking) return;
            isSeeking = false;
            if (typeof progressContainer.releasePointerCapture === 'function') {
                try { progressContainer.releasePointerCapture(e.pointerId); } catch {}
            }
            debouncedSave();
        };
        progressContainer.addEventListener('pointerup', stopSeeking);
        progressContainer.addEventListener('pointercancel', stopSeeking);
        progressContainer.addEventListener('keydown', handleSeekKeydown);
    }
    if (volumeSlider) {
        volumeSlider.setAttribute('aria-label', 'Volume');
        volumeSlider.setAttribute('aria-valuemin', '0');
        volumeSlider.setAttribute('aria-valuemax', '100');
        volumeSlider.addEventListener('input', () => {
            applyVolume(volumeSlider.value);
            debouncedSave();
        });
        volumeSlider.addEventListener('change', () => {
            applyVolume(volumeSlider.value);
            saveState();
        });
    }

    window.addEventListener('beforeunload', () => {
        stopVisualizationLoop();
        saveState();
        stateManager.stopAutosave();
    });

    // --- 5. INITIALIZATION ---
    const stateRestored = restoreState();
    if (!stateRestored) {
        loadSong(SONGS[currentSongIndex]);
        applyVolume(DEFAULT_VOLUME * 100);
        setPlayingUI(false);
    }

    renderPlaylist();
    renderVisualizationFrame();
    info('🎵 Global Music Player initialized with state persistence');
});
