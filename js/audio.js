/* ==========================================================================
   F1 ULTIMATE TEAM — PADDOCK EDITION
   2. F1 Soundtrack Jukebox (4 Local Studio Tracks + Custom MP3 Loader)
      & Precision Web Audio API UI/Walkout Synthesizer
   ========================================================================== */

const SOUNDTRACK_LIST = [
  { id: 'lounge', domId: 'bgm_lounge', title: 'Paddock Resort Lounge', artist: 'Menu & World Map', src: './assets/audio/gt7-lounge.ogg', mood: 'menu' },
  { id: 'cafe', domId: 'bgm_cafe', title: 'Paddock Sunset Jazz', artist: 'Hillside Lounge', src: './assets/audio/gt7-cafe.ogg', mood: 'menu' },
  { id: 'paddock', domId: 'bgm_paddock', title: 'F1 Paddock Telemetry', artist: 'Grid & Garage', src: './assets/audio/f1-paddock-pulse.mp3', mood: 'paddock' },
  { id: 'race', domId: 'bgm_race', title: 'Grand Prix Apex Drive', artist: 'Race Weekend', src: './assets/audio/f1-race-drive.ogg', mood: 'race' }
];

const MusicPlayer = {
  audio: null,
  initialized: false,
  tracks: [...SOUNDTRACK_LIST],
  currentIndex: 0,
  musicEnabled: true,
  volume: 0.34,
  userPaused: false,
  startedOnce: false,
  manualLock: false,

  getAudioForTrack(track) {
    if (track.domId) {
      const el = document.getElementById(track.domId);
      if (el) return el;
    }
    if (!track._customAudio) {
      track._customAudio = new Audio(track.src);
    }
    return track._customAudio;
  },

  bindAudioEvents(el) {
    if (!el || el._gtBound) return;
    el._gtBound = true;
    el.addEventListener('ended', () => this.nextTrack(true));
    el.addEventListener('play', () => this.syncUI());
    el.addEventListener('pause', () => this.syncUI());
  },

  init() {
    if (this.initialized) return;
    this.initialized = true;

    try {
      const pref = JSON.parse(localStorage.getItem('f1_gt7_audio_pref') || '{}');
      if (typeof pref.musicEnabled === 'boolean') this.musicEnabled = pref.musicEnabled;
      if (typeof pref.volume === 'number') this.volume = pref.volume;
      if (typeof pref.sfxEnabled === 'boolean') SoundFX.enabled = pref.sfxEnabled;
    } catch (e) {}

    this.tracks.forEach(t => {
      const el = this.getAudioForTrack(t);
      el.volume = this.volume;
      this.bindAudioEvents(el);
    });

    this.audio = this.getAudioForTrack(this.tracks[this.currentIndex]);
    this.audio.volume = this.volume;
    this.syncUI();

    const unlock = () => {
      SoundFX.init();
      if (this.musicEnabled && !this.userPaused && !this.startedOnce && this.audio) {
        this.startedOnce = true;
        this.audio.play().catch(() => {});
      }
      this.syncUI();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
  },

  savePref() {
    try {
      localStorage.setItem('f1_gt7_audio_pref', JSON.stringify({
        musicEnabled: this.musicEnabled,
        volume: this.volume,
        sfxEnabled: SoundFX.enabled
      }));
    } catch (e) {}
  },

  togglePlay() {
    this.init();
    if (!this.audio) return;
    if (this.audio.paused) {
      this.musicEnabled = true;
      this.userPaused = false;
      this.startedOnce = true;
      this.audio.play().catch(() => {});
    } else {
      this.userPaused = true;
      this.audio.pause();
    }
    this.savePref();
    this.syncUI();
  },

  selectTrack(index, lockManual = true) {
    this.init();
    if (index < 0 || index >= this.tracks.length) return;
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
      try { this.audio.currentTime = 0; } catch (e) {}
    }
    this.currentIndex = index;
    if (lockManual) this.manualLock = true;
    const nextEl = this.getAudioForTrack(this.tracks[index]);
    this.bindAudioEvents(nextEl);
    this.audio = nextEl;
    this.audio.volume = this.volume;
    if (this.musicEnabled && !this.userPaused) {
      this.startedOnce = true;
      this.audio.play().catch(() => {});
    }
    this.syncUI();
  },

  nextTrack(autoAdvance = false) {
    const next = (this.currentIndex + 1) % this.tracks.length;
    this.selectTrack(next, !autoAdvance);
  },

  cutsceneActive: false,
  wasPlayingBeforeCutscene: false,
  cutsceneFadeTimer: null,

  setContextMood(mood) {
    if (this.cutsceneActive) return;
    if (!this.audio || this.manualLock || !this.musicEnabled || this.userPaused) return;
    if (mood === 'race') {
      const idx = this.tracks.findIndex(t => t.id === 'race');
      if (idx !== -1 && this.currentIndex !== idx) this.selectTrack(idx, false);
    } else if (mood === 'cafe') {
      const idx = this.tracks.findIndex(t => t.id === 'cafe');
      if (idx !== -1 && this.currentIndex !== idx) this.selectTrack(idx, false);
    } else if (mood === 'menu' && this.tracks[this.currentIndex]?.id === 'race') {
      this.selectTrack(0, false);
    }
  },

  startCutsceneTheme() {
    this.init();
    const el = document.getElementById('bgm_cutscene');
    if (!el) return;
    this.cutsceneActive = true;
    this.wasPlayingBeforeCutscene = !!(this.audio && !this.audio.paused);
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    el.currentTime = 0;
    el.loop = true;
    const targetVol = Math.min(1, Math.max(0.24, this.volume * 1.2));
    el.volume = 0.04;
    el.play().then(() => {
      let step = 0;
      clearInterval(this.cutsceneFadeTimer);
      this.cutsceneFadeTimer = setInterval(() => {
        step++;
        el.volume = Math.min(targetVol, 0.04 + (targetVol - 0.04) * (step / 14));
        if (step >= 14) clearInterval(this.cutsceneFadeTimer);
      }, 45);
    }).catch(() => {});
  },

  stopCutsceneTheme(resumeMenuMusic = true) {
    this.cutsceneActive = false;
    clearInterval(this.cutsceneFadeTimer);
    const el = document.getElementById('bgm_cutscene');
    if (el && !el.paused) {
      el.pause();
      el.currentTime = 0;
    }
    if (resumeMenuMusic && this.wasPlayingBeforeCutscene && this.musicEnabled && !this.userPaused && this.audio) {
      this.audio.play().catch(() => {});
    }
  },

  duckVolume(ducked) {
    if (!this.audio) return;
    this.audio.volume = ducked ? Math.max(0.06, this.volume * 0.28) : this.volume;
  },

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, parseFloat(val)));
    if (this.audio) this.audio.volume = this.volume;
    this.savePref();
    this.syncUI();
  },

  loadCustomFile(file) {
    if (!file) return;
    this.init();
    const url = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    const idx = this.tracks.length;
    this.tracks.push({
      id: 'custom_' + Date.now(),
      title: cleanName,
      artist: 'Vlastní soundtrack',
      src: url,
      mood: 'custom'
    });
    this.musicEnabled = true;
    this.userPaused = false;
    this.selectTrack(idx, true);
    if (typeof showToast === 'function') showToast(`Hudba nahrána: ${cleanName}`);
  },

  nowPlayingTimer: null,
  lastAnnouncedKey: '',

  showNowPlayingNotice(track) {
    const corner = document.getElementById('gtNowPlayingCorner');
    if (!corner || !track) return;
    const key = `${track.id}_${track.title}`;
    if (this.lastAnnouncedKey === key && corner.classList.contains('visible')) return;
    this.lastAnnouncedKey = key;
    const lbl = document.getElementById('hudTrackTitle');
    const art = document.getElementById('hudTrackArtist');
    if (lbl) lbl.textContent = track.title;
    if (art) art.textContent = track.artist.replace(/\s*\(CC-BY\)/i, '');
    corner.classList.add('visible');
    clearTimeout(this.nowPlayingTimer);
    this.nowPlayingTimer = setTimeout(() => {
      corner.classList.remove('visible');
    }, 3800);
  },

  syncUI() {
    const t = this.tracks[this.currentIndex] || this.tracks[0];
    const playing = this.audio && !this.audio.paused;
    const eq = document.getElementById('hudEqBars');
    const lbl = document.getElementById('hudTrackTitle');
    const art = document.getElementById('hudTrackArtist');
    const btn = document.getElementById('hudPlayPauseBtn');
    if (eq) eq.classList.toggle('playing', !!playing);
    if (lbl && t) lbl.textContent = t.title;
    if (art && t) art.textContent = t.artist.replace(/\s*\(CC-BY\)/i, '');
    if (playing && t && `${t.id}_${t.title}` !== this.lastAnnouncedKey) {
      this.showNowPlayingNotice(t);
    }
    if (btn) btn.innerHTML = playing
      ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`
      : `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>`;
  }
};

/* ==================== PROCEDURAL GT7 & F1 SOUND FX ==================== */
const SoundFX = {
  enabled: true,
  ctx: null,

  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  },

  tone(freq, dur = 0.12, type = 'sine', vol = 0.06, delay = 0, slideTo = null) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const t = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(vol, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.01);
    } catch (e) {}
  },

  noiseBurst(dur = 0.22, vol = 0.05) {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const bufSize = Math.floor(this.ctx.sampleRate * dur);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      const src = this.ctx.createBufferSource();
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1800;
      const gain = this.ctx.createGain();
      gain.gain.value = vol;
      src.buffer = buf;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      src.start();
    } catch (e) {}
  },

  click() { this.tone(880, 0.055, 'sine', 0.035); },
  chime() { this.tone(660, 0.08, 'sine', 0.045); this.tone(990, 0.11, 'sine', 0.035, 0.035); },
  coin() { this.tone(1046.5, 0.08, 'triangle', 0.06, 0); this.tone(1396.9, 0.2, 'triangle', 0.06, 0.07); },
  packRip() { this.noiseBurst(0.28, 0.08); this.tone(320, 0.26, 'sawtooth', 0.06, 0, 960); },
  cardFlip() { this.noiseBurst(0.09, 0.035); this.tone(520, 0.09, 'triangle', 0.045, 0, 780); },
  beepLow() { this.tone(440, 0.16, 'square', 0.05); },
  beepGo() { this.tone(880, 0.42, 'sawtooth', 0.075); },
  tensionPulse() { this.tone(92, 0.36, 'triangle', 0.11, 0, 48); this.tone(184, 0.2, 'sine', 0.04, 0.02, 92); },
  bassDrop() { this.tone(145, 0.85, 'sawtooth', 0.12, 0, 38); this.tone(290, 0.55, 'triangle', 0.07, 0.04, 72); },
  iconFanfare() {
    [261.63, 329.63, 392.00, 523.25, 659.25, 783.99].forEach((f, i) => {
      this.tone(f, 1.15, 'triangle', 0.065, i * 0.085);
    });
  },
  heroFanfare() {
    [293.66, 369.99, 440.00, 587.33].forEach((f, i) => {
      this.tone(f, 0.8, 'sawtooth', 0.05, i * 0.08);
    });
  },
  whoosh() {
    this.noiseBurst(0.32, 0.065);
    this.tone(180, 0.3, 'sine', 0.055, 0, 540);
  },
  lightThunk(pitch = 1) {
    this.tone(120 * pitch, 0.14, 'triangle', 0.095, 0, 55);
    this.noiseBurst(0.05, 0.03);
  },
  gantryBeep(step = 0) {
    const f = 520 + step * 35;
    this.tone(f, 0.13, 'square', 0.045);
  },
  lightsOutBoom() {
    this.tone(110, 0.9, 'sawtooth', 0.13, 0, 32);
    this.tone(880, 0.35, 'triangle', 0.07, 0, 440);
    this.noiseBurst(0.45, 0.085);
  },
  vaultUnlock() {
    this.tone(160, 0.4, 'sawtooth', 0.075, 0, 70);
    this.tone(420, 0.18, 'triangle', 0.05, 0.12, 260);
    this.noiseBurst(0.35, 0.055);
  },
  heartbeat() {
    this.tone(68, 0.16, 'sine', 0.12, 0, 42);
    this.tone(62, 0.22, 'sine', 0.09, 0.18, 36);
  },
  stadiumRoar() {
    this.noiseBurst(1.1, 0.075);
    [130.81, 196.00, 261.63, 392.00].forEach((f, i) => {
      this.tone(f, 1.2, 'sawtooth', 0.035, i * 0.04);
    });
  },
  cardSlam() {
    this.tone(98, 0.45, 'triangle', 0.14, 0, 28);
    this.noiseBurst(0.18, 0.09);
  },
  statTick() {
    this.tone(980, 0.03, 'sine', 0.018);
  }
};
