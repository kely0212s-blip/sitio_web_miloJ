/**
 * ====================================================================
 * MILO J - ZONA ARCADE / JUEGOS (100% OFFLINE · LOCALSTORAGE POR USUARIO)
 * ====================================================================
 * - No pausa ni interfiere con la música de MiloPlayer.
 * - Incluye 2 minijuegos:
 *   1. Atrapa Notas (Canvas responsivo PC/móvil + silenciador de SFX)
 *   2. Trivia Milo J (10 preguntas por partida con retroalimentación inmediata)
 * - Progreso guardado exclusivamente en localStorage del visitante.
 */

(function initMiloArcade() {
  const STORAGE_KEY = 'milojArcadeProgress_v1';

  const DEFAULT_PROGRESS = () => ({
    totalPoints: 0,
    gamesPlayed: 0,
    catch: {
      bestScore: 0,
      gamesPlayed: 0,
      notesCaught: 0,
      vinylsCaught: 0
    },
    trivia: {
      bestScore: 0,
      bestCorrect: 0,
      gamesPlayed: 0,
      totalCorrect: 0
    }
  });

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS();
      const parsed = JSON.parse(raw);
      const base = DEFAULT_PROGRESS();
      return {
        totalPoints: Number(parsed.totalPoints) || 0,
        gamesPlayed: Number(parsed.gamesPlayed) || 0,
        catch: {
          bestScore: Number(parsed.catch?.bestScore) || 0,
          gamesPlayed: Number(parsed.catch?.gamesPlayed) || 0,
          notesCaught: Number(parsed.catch?.notesCaught) || 0,
          vinylsCaught: Number(parsed.catch?.vinylsCaught) || 0
        },
        trivia: {
          bestScore: Number(parsed.trivia?.bestScore) || 0,
          bestCorrect: Number(parsed.trivia?.bestCorrect) || 0,
          gamesPlayed: Number(parsed.trivia?.gamesPlayed) || 0,
          totalCorrect: Number(parsed.trivia?.totalCorrect) || 0
        }
      };
    } catch (e) {
      return DEFAULT_PROGRESS();
    }
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  const TROPHY_ICON_SVG = (size = 24) => `
    <svg class="arcade-ui-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 4h12v5a6 6 0 0 1-12 0V4Z" fill="#facc15" stroke="#0f172a" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M6 6H3.5a1.5 1.5 0 0 0-1.5 1.5v1A3.5 3.5 0 0 0 5.5 12H6" stroke="#d97706" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M18 6h2.5A1.5 1.5 0 0 1 22 7.5v1A3.5 3.5 0 0 1 18.5 12H18" stroke="#d97706" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M12 15v4" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>
      <path d="M8 20h8" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `;

  const REPLAY_ICON_SVG = (size = 18) => `
    <svg class="arcade-ui-svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 1 1-2.64-6.36"/>
      <polyline points="21 3 21 9 15 9"/>
    </svg>
  `;

  const TRIVIA_DIFFICULTIES = {
    easy: {
      id: 'easy',
      label: 'Fácil',
      emoji: '🌱',
      seconds: 20,
      points: 10,
      streakBonus: 5,
      penalty: 0,
      desc: '20 s por pregunta · Ritmo tranquilo · +10 pts por acierto'
    },
    medium: {
      id: 'medium',
      label: 'Medio',
      emoji: '⚡',
      seconds: 12,
      points: 15,
      streakBonus: 5,
      penalty: 0,
      desc: '12 s por pregunta · Ritmo moderado · +15 pts por acierto'
    },
    hard: {
      id: 'hard',
      label: 'Difícil',
      emoji: '🔥',
      seconds: 7,
      points: 20,
      streakBonus: 10,
      penalty: 5,
      desc: '7 s por pregunta · Desafío veloz · +20 pts (o -5 si fallas/se agota)'
    }
  };

  const SONG_BPM_MAP = {
    'tus-vueltas': 92,
    'milagrosa': 96,
    '1708': 94,
    'rara-vez': 120,
    'carencias-de-cordura': 108,
    'bzrp-session-57': 92,
    'fruto': 118,
    'mai': 88,
    'Una-bala': 114,
    'vitalicio': 102,
    'nino': 95,
    'antes-de-los-20': 98,
    'retirada': 110,
    'ni-carlos-ni-jose': 105,
    'ashe-ashe': 126,
    'luciernagas': 84
  };

  const RHYTHM_LANES = [68, 154, 240, 326, 412];
  const RHYTHM_HIT_Y = 410;
  // Patrones rítmicos de 16 pasos por compás 4/4 (semicorcheas): combinan golpes seguidos y pausas reales
  const RHYTHM_BAR_PATTERNS = {
    soft: [
      [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0], // Frase espaciada + pausa larga
      [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0], // Dos golpes, silencio, respuesta sincopada
      [1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]  // Negra, doble golpe rápido, silencio, pickup
    ],
    groove: [
      [1, 0, 1, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0], // Motivo de 3 golpes + pausa + respuesta de 2
      [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0], // Clave 3-3-2 + doble toque + descanso
      [1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1, 0], // Doble golpe, pulso, silencio de 1 tiempo, cierre
      [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0]  // Pregunta de 3 notas, pausa, ráfaga de 3
    ],
    high: [
      [1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0, 0, 0], // Corrida de 4 golpes + respiro + cierre de 3
      [1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0], // Ráfaga triple, pausa corta, remate + pausa
      [1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 1, 0, 0], // Pulsos + corrida rápida + silencio corto
      [1, 1, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 1, 0]  // Riff sincopado, respiro de 1 tiempo, remate triple
    ],
    cadence: [
      [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // Cierre de frase con respiración amplia
      [1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], // Doble golpe + reposo de fin de frase
      [1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0]  // Síncopa final + descanso de compás
    ]
  };
  const RHYTHM_LANE_MOTIFS = [
    [1, 1, 1, 0, -1, -1, 1, 0],     // Escalera ascendente con repetición y vuelta
    [1, 0, 1, -1, -1, 0, 1, -1],    // Nota repetida + ola melódica
    [1, -1, 1, 1, -1, 0, -1, -1],   // Arpegio de piano con acento repetido
    [0, 1, 0, 1, -1, 0, -1, 1],     // Eco rítmico
    [2, -1, 1, 0, -2, 1, 0, -1]     // Saltos musicales tras pausas + pasos cortos
  ];

  class MiloArcadeController {
    constructor(rootEl) {
      this.root = rootEl;
      if (!this.root) return;

      this.progress = loadProgress();
      this.screen = 'menu'; // 'menu' | 'catch' | 'trivia'

      // Audio independiente del juego (cuando Atrapa Notas usa su propia canción, pausa temporalmente MiloPlayer)
      this.selectedGameMusicId = '';
      this._baseGameAudioVolume = 0.72;
      this.gameAudio = new Audio();
      this.gameAudio.loop = false;
      this.gameAudio.volume = this._baseGameAudioVolume;
      this.gameAudio.preload = 'metadata';
      this._glitchTimers = [];
      this._coverImgCache = new Map();
      this._energyProfileCache = new Map();
      this._decodeAudioCtx = null;
      this._mainPlayerPausedByGame = false;
      this._handlingMainPlayerSync = false;
      this._shownGameMusicToast = false;
      this._initGameAudioEvents();

      // Estado Atrapa Notas
      this.catchState = null;
      this.catchRaf = null;

      // Estado Trivia
      this.triviaState = null;
      this.triviaTimerId = null;
      this.selectedTriviaDifficulty = 'medium';

      this.renderShell();
      this._bindGlobalEvents();
      this.showMenu();

      if (window.MiniMiloSprite) {
        window.MiniMiloSprite.onReady(() => this._syncCharacterImages());
      }
    }

    _getSpriteInfo() {
      return window.MiniMiloSprite
        ? window.MiniMiloSprite.getState()
        : { src: 'assets/images/mini-milo-j.svg', drawable: null, aspectRatio: 220 / 380, isOpaqueRect: false };
    }

    _syncCharacterImages() {
      const sprite = this._getSpriteInfo();
      this.root.querySelectorAll('.arcade-milo-sprite').forEach(img => {
        img.src = sprite.src;
        img.classList.toggle('is-circular-badge', !!sprite.isOpaqueRect);
        if (img.parentElement) {
          img.parentElement.classList.toggle('is-circular-badge', !!sprite.isOpaqueRect);
          img.parentElement.classList.toggle('is-cutout', !sprite.isOpaqueRect);
        }
      });
      if (this.screen === 'catch' && this.catchState && !this.catchState.running) {
        this._drawCatchFrame();
      }
    }

    _isMuted() {
      return !!(window.soundFX && window.soundFX.muted);
    }

    _toggleSfxMute() {
      if (!window.soundFX) return;
      const muted = window.soundFX.toggleMute();
      if (window.showToast) {
        window.showToast(
          muted ? 'Efectos de sonido silenciados (tu música sigue sonando)' : 'Efectos de sonido activados',
          'info'
        );
      }
      this._updateSfxButtons();
    }

    _updateSfxButtons() {
      const muted = this._isMuted();
      this.root.querySelectorAll('[data-sfx-toggle]').forEach(btn => {
        btn.innerHTML = muted
          ? '<span>🔇</span><span>SFX Off</span>'
          : '<span>🔊</span><span>SFX On</span>';
        btn.classList.toggle('is-muted', muted);
        btn.setAttribute('aria-pressed', muted ? 'true' : 'false');
        btn.title = muted
          ? 'Activar efectos de sonido del juego'
          : 'Silenciar efectos de sonido (no afecta la música)';
      });
    }

    _bindGlobalEvents() {
      document.addEventListener('soundMuteChanged', () => this._updateSfxButtons());

      document.addEventListener('miloPlayerPlay', () => {
        if (this._handlingMainPlayerSync) return;
        if (this._isGameMusicActive()) {
          this._suspendMainPlayerForGame();
          if (window.showToast && !this._shownGameMusicToast) {
            this._shownGameMusicToast = true;
            window.showToast('El reproductor principal queda en pausa mientras suena la música de Atrapa Notas.', 'info');
          }
        } else {
          this._mainPlayerPausedByGame = false;
        }
      });

      document.addEventListener('miloPlayerPause', () => {
        if (this._handlingMainPlayerSync) return;
        if (!this._isGameMusicActive()) {
          this._mainPlayerPausedByGame = false;
        }
      });

      document.addEventListener('tabChanged', e => {
        if (e.detail?.tab !== 'juegos') {
          if (this.catchState && this.catchState.running && !this.catchState.paused) {
            this._pauseCatchGame(true);
          } else {
            this._stopGameMusic();
          }
          this._restoreMainPlayerAfterGame();
          this._pauseTriviaTimer();
        } else if (this.screen === 'trivia' && this.triviaState && !this.triviaState.answered) {
          this._resumeTriviaTimer();
        }
      });

      this._onKeyDown = e => {
        if (this.screen !== 'catch' || !this.catchState || !this.catchState.running) return;
        const view = document.getElementById('view-juegos');
        if (!view || !view.classList.contains('active')) return;

        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          this.catchState.keys.left = true;
          this.catchState.player.pointerTargetX = null;
          e.preventDefault();
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          this.catchState.keys.right = true;
          this.catchState.player.pointerTargetX = null;
          e.preventDefault();
        } else if (this.catchState.rhythmMode && e.key >= '1' && e.key <= '5') {
          const idx = parseInt(e.key, 10) - 1;
          if (RHYTHM_LANES[idx] !== undefined) {
            this.catchState.player.pointerTargetX = RHYTHM_LANES[idx];
            e.preventDefault();
          }
        } else if (e.key === ' ' || e.key === 'Escape') {
          if (e.key === ' ') e.preventDefault();
          this._toggleCatchPause();
        }
      };

      this._onKeyUp = e => {
        if (!this.catchState) return;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          this.catchState.keys.left = false;
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          this.catchState.keys.right = false;
        }
      };

      window.addEventListener('keydown', this._onKeyDown);
      window.addEventListener('keyup', this._onKeyUp);
    }

    renderShell() {
      this.root.innerHTML = `
        <div class="arcade-header">
          <div class="section-sticker-badge">✦ ZONA ARCADE · 100% SIN INTERNET ✦</div>
          <h2>Juegos &amp; Arcade Milo&nbsp;J</h2>
          <p>Juega sin pausar tu música</p>
        </div>
        <div id="arcadeStage" class="arcade-stage"></div>
      `;
      this.stage = this.root.querySelector('#arcadeStage');
    }

    _getPlayableGameSongs() {
      const list = window.SONGS_DATA || [];
      return list.filter(s => s && s.audioUrl);
    }

    _getSelectedGameSong() {
      if (!this.selectedGameMusicId) return null;
      return this._getPlayableGameSongs().find(s => s.id === this.selectedGameMusicId) || null;
    }

    _getSongDurationSeconds(song) {
      if (!song || !song.duration) return 160;
      const parts = String(song.duration).split(':').map(n => parseInt(n, 10));
      if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return Math.max(20, parts[0] * 60 + parts[1]);
      }
      return 160;
    }

    _getSongBPM(song) {
      if (!song) return 105;
      return Number(song.bpm) || SONG_BPM_MAP[song.id] || 105;
    }

    _getSongCoverEntry(song) {
      if (!song || !song.coverUrl) return null;
      const key = song.coverUrl;
      if (this._coverImgCache.has(key)) {
        return this._coverImgCache.get(key);
      }
      const img = new Image();
      const entry = { img, loaded: false, error: false };
      img.onload = () => {
        entry.loaded = true;
        if (this.screen === 'catch' && this.catchState && !this.catchState.running) {
          this._drawCatchFrame();
        }
      };
      img.onerror = () => {
        entry.error = true;
      };
      img.src = song.coverUrl;
      this._coverImgCache.set(key, entry);
      return entry;
    }

    async _loadSongEnergyProfile(song) {
      if (!song || !song.audioUrl) return null;
      if (this._energyProfileCache.has(song.id)) {
        return this._energyProfileCache.get(song.id);
      }
      if (window.location.protocol === 'file:' || !window.fetch) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      // Marcar como pendiente para evitar descargas duplicadas
      this._energyProfileCache.set(song.id, null);
      try {
        const res = await fetch(song.audioUrl);
        if (!res.ok) return null;
        const arrBuf = await res.arrayBuffer();
        if (!this._decodeAudioCtx) {
          this._decodeAudioCtx = new AudioCtx();
        }
        const audioBuf = await this._decodeAudioCtx.decodeAudioData(arrBuf);
        const channel = audioBuf.getChannelData(0);
        const binSec = 0.1;
        const step = Math.max(1, Math.floor(audioBuf.sampleRate * binSec));
        const binCount = Math.max(1, Math.floor(channel.length / step));
        const rawRms = new Float32Array(binCount);
        let maxRms = 0.0001;

        for (let b = 0; b < binCount; b++) {
          const start = b * step;
          const end = Math.min(channel.length, start + step);
          let sumSq = 0;
          // Muestrear cada 4 frames para cálculo ultra rápido
          let samples = 0;
          for (let i = start; i < end; i += 4) {
            const v = channel[i];
            sumSq += v * v;
            samples++;
          }
          const rms = samples ? Math.sqrt(sumSq / samples) : 0;
          rawRms[b] = rms;
          if (rms > maxRms) maxRms = rms;
        }

        const energy = new Float32Array(binCount);
        const peaks = new Float32Array(binCount);
        for (let b = 0; b < binCount; b++) {
          energy[b] = Math.min(1, rawRms[b] / (maxRms * 0.85));
          const prev = b > 0 ? energy[b - 1] : energy[b];
          peaks[b] = Math.max(0, Math.min(1, (energy[b] - prev) * 3.4));
        }

        const profile = { binSec, duration: audioBuf.duration, energy, peaks };
        this._energyProfileCache.set(song.id, profile);
        if (this.catchState?.rhythmMode && this.catchState.song?.id === song.id && audioBuf.duration > 1) {
          this.catchState.songDuration = audioBuf.duration;
        }
        return profile;
      } catch (e) {
        return null;
      }
    }

    _getCatchSongProgress(st) {
      if (!st || !st.rhythmMode) {
        return { current: st?.elapsed || 0, duration: 0, ratio: 0, pct: 0 };
      }
      if (st.finalProgress) {
        return st.finalProgress;
      }

      const audio = this.gameAudio;
      const isSameSong = !!(audio && audio.getAttribute('data-song-id') === (st.song?.id || ''));
      const audioHealthy = !!(isSameSong && !st.songFailedToLoad && !audio.error);
      const hasValidAudioDuration = !!(
        audioHealthy &&
        Number.isFinite(audio.duration) &&
        audio.duration > 0
      );
      const estimatedDuration = (Number.isFinite(st.songDuration) && st.songDuration > 0)
        ? st.songDuration
        : this._getSongDurationSeconds(st.song);

      const duration = hasValidAudioDuration ? audio.duration : estimatedDuration;

      let current;
      if (st.songCompleted) {
        current = duration;
      } else if (audioHealthy && Number.isFinite(audio.currentTime) && audio.currentTime > 0) {
        current = audio.currentTime;
      } else {
        current = st.elapsed || 0;
      }

      current = Math.max(0, Math.min(duration, current));
      const ratio = duration > 0 ? Math.max(0, Math.min(1, current / duration)) : 0;
      const pct = ratio * 100;
      return { current, duration, ratio, pct };
    }

    _getRhythmSnapshot(st) {
      const bpm = this._getSongBPM(st.song);
      const progressInfo = this._getCatchSongProgress(st);
      const progress = progressInfo.ratio;
      const currentTime = progressInfo.current;
      const profile = st.song ? this._energyProfileCache.get(st.song.id) : null;

      let energy = 0.5;
      let onset = 0;
      if (profile && profile.energy.length) {
        const idx = Math.min(profile.energy.length - 1, Math.max(0, Math.floor(currentTime / profile.binSec)));
        energy = profile.energy[idx];
        onset = profile.peaks[idx];
      } else {
        // Curva musical estructurada (Intro -> Verso -> Estribillo -> Puente -> Final -> Outro)
        if (progress < 0.12) energy = 0.28 + (progress / 0.12) * 0.22;
        else if (progress < 0.32) energy = 0.48 + Math.sin(((progress - 0.12) / 0.2) * Math.PI) * 0.16;
        else if (progress < 0.54) energy = 0.78 + Math.sin(((progress - 0.32) / 0.22) * Math.PI) * 0.16;
        else if (progress < 0.70) energy = 0.52 + ((progress - 0.54) / 0.16) * 0.18;
        else if (progress < 0.92) energy = 0.84 + Math.sin(((progress - 0.70) / 0.22) * Math.PI) * 0.16;
        else energy = Math.max(0.22, 0.72 * (1 - (progress - 0.92) / 0.08));
        const beatPos = (currentTime * (bpm / 60)) % 1;
        onset = beatPos < 0.22 ? 0.65 : 0.1;
      }

      const intensityLevel = Math.min(4, Math.max(1, 1 + Math.floor(energy * 3.6)));
      return { bpm, energy, onset, intensityLevel, progress };
    }

    _initGameAudioEvents() {
      if (!this.gameAudio) return;
      const syncDuration = () => {
        if (this.catchState?.rhythmMode && Number.isFinite(this.gameAudio.duration) && this.gameAudio.duration > 0) {
          this.catchState.songDuration = this.gameAudio.duration;
        }
      };
      this.gameAudio.addEventListener('loadedmetadata', syncDuration);
      this.gameAudio.addEventListener('durationchange', syncDuration);
      this.gameAudio.addEventListener('canplay', syncDuration);
      this.gameAudio.addEventListener('timeupdate', () => {
        const st = this.catchState;
        if (st && st.running && st.rhythmMode && !st.paused) {
          this._updateCatchHUD();
        }
      });
      this.gameAudio.addEventListener('ended', () => {
        const st = this.catchState;
        if (st && st.running && st.rhythmMode && !st.paused && st.lives >= 1 && st.missedGood < 3) {
          this._completeRhythmVictory();
        }
      });
      this.gameAudio.addEventListener('error', () => {
        const st = this.catchState;
        if (st && st.running && st.rhythmMode && !st.songFailedToLoad) {
          st.songFailedToLoad = true;
          if (window.showToast) {
            window.showToast('No se encontró el MP3 local de esta canción; jugando con su ritmo y duración base.', 'info');
          }
        }
      });
    }

    _setAudioPreservesPitch(enabled) {
      if (!this.gameAudio) return;
      try {
        if ('preservesPitch' in this.gameAudio) this.gameAudio.preservesPitch = enabled;
        if ('mozPreservesPitch' in this.gameAudio) this.gameAudio.mozPreservesPitch = enabled;
        if ('webkitPreservesPitch' in this.gameAudio) this.gameAudio.webkitPreservesPitch = enabled;
      } catch (e) {}
    }

    _resetGameAudioGlitch() {
      if (this._glitchTimers && this._glitchTimers.length) {
        this._glitchTimers.forEach(id => clearTimeout(id));
        this._glitchTimers = [];
      }
      if (this.gameAudio) {
        try {
          this.gameAudio.volume = this._baseGameAudioVolume;
          this.gameAudio.playbackRate = 1.0;
          this._setAudioPreservesPitch(true);
        } catch (e) {}
      }
    }

    _triggerGameAudioGlitch() {
      if (!this.selectedGameMusicId || !this.gameAudio || this.gameAudio.paused) return;
      this._resetGameAudioGlitch();
      const baseVol = this._baseGameAudioVolume;
      const setAudioState = (vol, rate) => {
        if (!this.gameAudio) return;
        try { this.gameAudio.volume = Math.max(0, Math.min(1, vol)); } catch (e) {}
        try { this.gameAudio.playbackRate = rate; } catch (e) {}
      };

      // Micro-efecto breve de fallo/bajón en el audio del juego y luego continúa normal
      this._setAudioPreservesPitch(false);
      setAudioState(0.14, 0.62);
      this._glitchTimers.push(setTimeout(() => setAudioState(baseVol * 0.58, 0.86), 85));
      this._glitchTimers.push(setTimeout(() => setAudioState(0.12, 0.58), 165));
      this._glitchTimers.push(setTimeout(() => setAudioState(baseVol * 0.78, 0.92), 250));
      this._glitchTimers.push(setTimeout(() => {
        this._glitchTimers = [];
        this._setAudioPreservesPitch(true);
        setAudioState(baseVol, 1.0);
      }, 340));
    }

    _getMusicModeHintText() {
      const song = this._getSelectedGameSong();
      if (!song) {
        return '🕹️ Modo clásico: dificultad progresiva de fácil a difícil sin música del juego.';
      }
      const bpm = this._getSongBPM(song);
      return `🎹 Modo rítmico: portada de "${song.title}" de fondo, carriles al ritmo (${bpm} BPM), línea de acierto y sin trampas.`;
    }

    _getCatchLegendHTML() {
      const song = this._getSelectedGameSong();
      if (song) {
        return `
          <span>🎵 Nota en la línea: <strong>+10 pts</strong> (+5 ¡Perfecto!)</span>
          <span>💿 Vinilo en la línea: <strong>+25 pts</strong> (+5 ¡Perfecto!)</span>
          <span>🎹 Carriles al ritmo · <strong>Sin trampas</strong></span>
          <span>⚠️ Dejar pasar 3 notas/discos buenos: <strong>Fin</strong></span>
        `;
      }
      return `
        <span>🎵 Nota musical: <strong>+10 pts</strong></span>
        <span>💿 Vinilo dorado: <strong>+25 pts</strong></span>
        <span>🧪 Nota tóxica / disco roto: <strong>-1 vida</strong></span>
        <span>⚠️ Dejar pasar 3 notas/discos buenos: <strong>Fin</strong></span>
      `;
    }

    _buildMusicSelectHTML() {
      const songs = this._getPlayableGameSongs();
      const optionsHTML = songs.map(s => {
        const selected = this.selectedGameMusicId === s.id ? 'selected' : '';
        return `<option value="${s.id}" ${selected}>🎵 ${s.title} — ${s.album}</option>`;
      }).join('');
      return `
        <div class="catch-music-picker">
          <label for="catchMusicSelect" class="catch-music-label">🎧 Canción / Modo de juego</label>
          <select id="catchMusicSelect" class="catch-music-select">
            <option value="" ${!this.selectedGameMusicId ? 'selected' : ''}>🔇 Sin canción (modo clásico progresivo)</option>
            ${optionsHTML}
          </select>
          <p class="catch-music-mode-hint" id="catchMusicModeHint">${this._getMusicModeHintText()}</p>
        </div>
      `;
    }

    _bindMusicSelectEvents(container) {
      const selectEl = container?.querySelector('#catchMusicSelect');
      if (!selectEl) return;
      selectEl.addEventListener('change', e => {
        this.selectedGameMusicId = e.target.value || '';
        const hintEl = container.querySelector('#catchMusicModeHint');
        if (hintEl) hintEl.textContent = this._getMusicModeHintText();
        const legendEl = container.querySelector('#catchLegend');
        if (legendEl) legendEl.innerHTML = this._getCatchLegendHTML();
        const song = this._getSelectedGameSong();
        if (song) {
          this._getSongCoverEntry(song);
          this._loadSongEnergyProfile(song);
        }
        if (this.catchState && !this.catchState.running) {
          this.catchState.rhythmMode = !!song;
          this.catchState.song = song;
          this.catchState.songDuration = song ? this._getSongDurationSeconds(song) : 0;
          this.catchState.finalProgress = null;
          this.catchState.songCompleted = false;
          this.catchState.elapsed = 0;
          this.catchState.missedGood = 0;
          this.catchState.lastDisplayedSec = -1;
          this.catchState.lastDisplayedPct = -1;
          this.catchState.coverEntry = song ? this._getSongCoverEntry(song) : null;
          this._updateCatchHUD();
          this._drawCatchFrame();
        }
      });
    }

    _isMainPlayerPlaying(player = window.miloPlayer) {
      if (!player) return false;
      return Boolean(player.playing || (player.usingLocalAudio && player.audioEl && !player.audioEl.paused));
    }

    _isGameMusicActive() {
      return Boolean(
        this.screen === 'catch' &&
        this.catchState &&
        this.catchState.running &&
        !this.catchState.paused &&
        this.catchState.rhythmMode &&
        this.selectedGameMusicId
      );
    }

    _suspendMainPlayerForGame() {
      const player = window.miloPlayer;
      if (!player || !this._isMainPlayerPlaying(player)) return;
      this._mainPlayerPausedByGame = true;
      this._handlingMainPlayerSync = true;
      try {
        player.pause();
      } catch (e) {}
      this._handlingMainPlayerSync = false;
    }

    _restoreMainPlayerAfterGame() {
      if (!this._mainPlayerPausedByGame) return;
      this._mainPlayerPausedByGame = false;
      const player = window.miloPlayer;
      if (!player) return;
      this._handlingMainPlayerSync = true;
      try {
        player.play();
      } catch (e) {}
      this._handlingMainPlayerSync = false;
    }

    _startGameMusic() {
      this._resetGameAudioGlitch();
      if (!this.gameAudio) return;
      if (!this.selectedGameMusicId) {
        this._stopGameMusic();
        return;
      }
      const song = this._getSelectedGameSong();
      if (!song || !song.audioUrl) {
        this._stopGameMusic();
        return;
      }
      this._suspendMainPlayerForGame();
      try {
        this.gameAudio.loop = false;
        if (this.gameAudio.getAttribute('data-song-id') !== song.id || this.gameAudio.error) {
          this.gameAudio.src = song.audioUrl;
          this.gameAudio.setAttribute('data-song-id', song.id);
          this.gameAudio.load();
        }
        this.gameAudio.currentTime = 0;
        this.gameAudio.play().catch(() => {
          if (this.catchState && this.catchState.rhythmMode) {
            this.catchState.songFailedToLoad = true;
          }
        });
      } catch (e) {
        if (this.catchState && this.catchState.rhythmMode) {
          this.catchState.songFailedToLoad = true;
        }
      }
    }

    _pauseGameMusic() {
      this._resetGameAudioGlitch();
      try {
        if (this.gameAudio && !this.gameAudio.paused) {
          this.gameAudio.pause();
        }
      } catch (e) {}
    }

    _resumeGameMusic() {
      if (!this.selectedGameMusicId || !this.gameAudio) return;
      this._resetGameAudioGlitch();
      try {
        if (this.gameAudio.src && this.gameAudio.paused && !this.catchState?.songFailedToLoad) {
          this.gameAudio.play().catch(() => {});
        }
      } catch (e) {}
    }

    _stopGameMusic() {
      this._resetGameAudioGlitch();
      try {
        if (this.gameAudio) {
          this.gameAudio.pause();
          this.gameAudio.currentTime = 0;
        }
      } catch (e) {}
    }

    stopAllForIntroExit(resetView = false) {
      this._mainPlayerPausedByGame = false;
      this._stopCatchLoop();
      this._stopTriviaTimer();
      this._stopGameMusic();
      if (resetView) {
        this.showMenu();
      }
    }

    /* =================================================================
       PANTALLA 1: MENÚ PRINCIPAL DEL ARCADE
       ================================================================= */
    showMenu() {
      this._stopCatchLoop();
      this._stopTriviaTimer();
      this._stopGameMusic();
      this._restoreMainPlayerAfterGame();
      this.screen = 'menu';
      const sprite = this._getSpriteInfo();
      const p = this.progress;

      this.stage.innerHTML = `
        <div class="arcade-hero-banner">
          <div class="arcade-hero-avatar ${sprite.isOpaqueRect ? 'is-circular-badge' : 'is-cutout'}">
            <img src="${sprite.src}" alt="Mini Milo J" class="arcade-milo-sprite" draggable="false" />
          </div>
          <div class="arcade-hero-info">
            <div class="arcade-hero-top-row">
              <span class="arcade-offline-pill">⚡ 100% Offline</span>
              <button class="btn-arcade-sfx" data-sfx-toggle></button>
            </div>
            <h3>¡Listo pa' jugar con Mini Milo&nbsp;J!</h3>
            <p>Atrapa notas musicales, suma monedas y demuestra cuánto sabes de <strong>111</strong>, <strong>166</strong> y <strong>En Dormir Sin Madrid</strong>.</p>
          </div>
        </div>

        <div class="arcade-stats-grid" aria-label="Tu progreso local">
          <div class="arcade-stat-card">
            <span class="stat-emoji stat-svg-wrap">${TROPHY_ICON_SVG(26)}</span>
            <strong class="stat-value">${p.totalPoints}</strong>
            <span class="stat-label">Puntos acumulados</span>
          </div>
          <div class="arcade-stat-card">
            <span class="stat-emoji">🎵</span>
            <strong class="stat-value">${p.catch.bestScore}</strong>
            <span class="stat-label">Récord Atrapa Notas</span>
          </div>
          <div class="arcade-stat-card">
            <span class="stat-emoji">🧠</span>
            <strong class="stat-value">${p.trivia.bestCorrect}/10</strong>
            <span class="stat-label">Récord Trivia (${p.trivia.bestScore} pts)</span>
          </div>
          <div class="arcade-stat-card">
            <span class="stat-emoji">🎮</span>
            <strong class="stat-value">${p.gamesPlayed}</strong>
            <span class="stat-label">Partidas jugadas</span>
          </div>
        </div>

        <div class="arcade-menu-grid">
          <article class="arcade-game-card">
            <div class="game-card-badge">MINIJUEGO 1 · REFLEJOS</div>
            <div class="game-card-visual catch-visual">
              <div class="visual-icons-float" aria-hidden="true">
                <span class="v-note">♪</span>
                <span class="v-vinyl">💿</span>
                <span class="v-toxic">☠️</span>
              </div>
              <img src="${sprite.src}" alt="Mini Milo J" class="arcade-milo-sprite game-card-char ${sprite.isOpaqueRect ? 'is-circular-badge' : ''}" draggable="false" />
            </div>
            <div class="game-card-body">
              <h4>Atrapa Notas</h4>
              <p>Mueve a Mini Milo&nbsp;J con teclado, mouse o deslizando el dedo. Atrapa notas musicales (<strong>+10 pts</strong>) y vinilos dorados (<strong>+25 pts</strong>). Esquiva notas tóxicas y discos rotos (<strong>3 vidas</strong>).</p>
              <div class="game-card-meta">
                <span>🏆 Récord: <strong>${p.catch.bestScore} pts</strong></span>
                <span>🕹️ ${p.catch.gamesPlayed} partidas</span>
              </div>
              <button class="btn-play-game" id="btnStartCatchMode">▶ Jugar Atrapa Notas</button>
            </div>
          </article>

          <article class="arcade-game-card">
            <div class="game-card-badge">MINIJUEGO 2 · CONOCIMIENTO</div>
            <div class="game-card-visual trivia-visual">
              <img
                src="assets/images/trivia-banner.png"
                alt="Escenario de Trivia Milo J"
                class="trivia-banner-img"
                onerror="this.onerror=null; this.src='assets/images/trivia-banner.svg';"
              />
            </div>
            <div class="game-card-body">
              <h4>Trivia Milo&nbsp;J</h4>
              <p><strong>10 preguntas</strong> aleatorias por partida sobre sus canciones, álbumes (<em>111</em>, <em>En Dormir Sin Madrid</em>, <em>166</em>) y letras para completar con respuesta inmediata.</p>
              <div class="game-card-meta">
                <span>🏆 Mejor: <strong>${p.trivia.bestCorrect}/10 (${p.trivia.bestScore} pts)</strong></span>
                <span>🕹️ ${p.trivia.gamesPlayed} partidas</span>
              </div>
              <button class="btn-play-game" id="btnStartTriviaMode">▶ Jugar Trivia Milo&nbsp;J</button>
            </div>
          </article>
        </div>
      `;

      this._updateSfxButtons();

      this.stage.querySelector('[data-sfx-toggle]')?.addEventListener('click', () => this._toggleSfxMute());
      this.stage.querySelector('#btnStartCatchMode')?.addEventListener('click', () => {
        if (window.soundFX?.playPop) window.soundFX.playPop(640);
        this.openCatchGame();
      });
      this.stage.querySelector('#btnStartTriviaMode')?.addEventListener('click', () => {
        if (window.soundFX?.playPop) window.soundFX.playPop(680);
        this.openTriviaGame();
      });
    }

    /* =================================================================
       MINIJUEGO 1: ATRAPA NOTAS (HTML5 CANVAS 100% OFFLINE)
       ================================================================= */
    openCatchGame() {
      this._stopCatchLoop();
      this._stopTriviaTimer();
      this._stopGameMusic();
      this._restoreMainPlayerAfterGame();
      this.screen = 'catch';
      const sprite = this._getSpriteInfo();

      this.stage.innerHTML = `
        <div class="arcade-game-shell">
          <div class="arcade-topbar">
            <button class="btn-arcade-back" id="btnCatchBack">← Menú</button>
            <div class="arcade-topbar-title">🎵 Atrapa Notas</div>
            <div class="arcade-topbar-actions">
              <button class="btn-arcade-sfx" data-sfx-toggle></button>
              <button class="btn-arcade-pause" id="btnCatchPause" title="Pausar / Reanudar" style="display:none;">⏸ Pausar</button>
            </div>
          </div>

          <div class="catch-hud catch-hud-6">
            <div class="hud-pill">
              <span class="hud-label">PUNTOS</span>
              <strong id="catchScoreVal">0</strong>
            </div>
            <div class="hud-pill">
              <span class="hud-label" id="catchLevelLabel">NIVEL</span>
              <strong id="catchLevelVal">1</strong>
            </div>
            <div class="hud-pill">
              <span class="hud-label" id="catchTimeLabel">TIEMPO</span>
              <strong id="catchTimeVal">0:00</strong>
              <span class="hud-sub" id="catchTimeSub" style="display:none;">0:00/0:00</span>
            </div>
            <div class="hud-pill">
              <span class="hud-label">RÉCORD</span>
              <strong id="catchBestVal">${this.progress.catch.bestScore}</strong>
            </div>
            <div class="hud-pill hud-lives">
              <span class="hud-label">VIDAS</span>
              <strong id="catchLivesVal">❤️❤️❤️</strong>
            </div>
            <div class="hud-pill hud-missed">
              <span class="hud-label">PASADAS</span>
              <strong id="catchMissedVal">0/3</strong>
            </div>
          </div>

          <div class="catch-canvas-wrap">
            <canvas id="catchGameCanvas" width="480" height="560"></canvas>
            <button
              type="button"
              class="btn-catch-corner-pause"
              id="btnCatchCornerPause"
              title="Pausar partida (Espacio)"
              aria-label="Pausar partida"
              style="display:none;"
            >
              <span>⏸</span><span>Pausa</span>
            </button>

            <div class="catch-overlay active" id="catchOverlay">
              <div class="catch-overlay-card" id="catchOverlayCard">
                <div class="overlay-char-wrap ${sprite.isOpaqueRect ? 'is-circular-badge' : 'is-cutout'}">
                  <img src="${sprite.src}" alt="Mini Milo J" class="arcade-milo-sprite" draggable="false" />
                </div>
                <h3>Atrapa Notas</h3>
                <div class="catch-legend" id="catchLegend">
                  ${this._getCatchLegendHTML()}
                </div>
                ${this._buildMusicSelectHTML()}
                <p class="catch-controls-hint">
                  PC: Flechas / A-D o mueve el mouse<br />
                  Teléfono: Desliza o mantén pulsados los botones
                </p>
                <button class="btn-play-game" id="btnCatchLaunch">▶ Empezar partida</button>
              </div>
            </div>
          </div>

          <div class="catch-touch-pad" id="catchTouchPad" aria-label="Controles táctiles">
            <button type="button" class="touch-dir-btn" id="btnTouchLeft" aria-label="Mover a la izquierda">◀ Izquierda</button>
            <button type="button" class="touch-dir-btn" id="btnTouchRight" aria-label="Mover a la derecha">Derecha ▶</button>
          </div>
        </div>
      `;

      this._updateSfxButtons();

      const canvas = this.stage.querySelector('#catchGameCanvas');
      const overlay = this.stage.querySelector('#catchOverlay');
      const overlayCard = this.stage.querySelector('#catchOverlayCard');
      const touchPad = this.stage.querySelector('#catchTouchPad');

      const initialSong = this._getSelectedGameSong();
      if (initialSong) {
        this._getSongCoverEntry(initialSong);
        this._loadSongEnergyProfile(initialSong);
      }

      this.catchState = {
        canvas,
        ctx: canvas.getContext('2d'),
        logicalW: 480,
        logicalH: 560,
        running: false,
        paused: false,
        rhythmMode: !!initialSong,
        song: initialSong,
        songDuration: initialSong ? this._getSongDurationSeconds(initialSong) : 0,
        songFailedToLoad: false,
        songCompleted: false,
        finalProgress: null,
        rhythmClock: 0,
        lastSubBeat: -1,
        lastNoteLane: 2,
        rhythmPatternDir: 1,
        rhythmNotesSpawned: 0,
        lastRhythmSpawnTime: -1,
        currentBarIdx: -1,
        currentBarPattern: RHYTHM_BAR_PATTERNS.soft[0],
        currentBarMotif: RHYTHM_LANE_MOTIFS[0],
        currentBarVy: 245,
        barStepCounter: 0,
        beatPulse: 0,
        laneFlashes: [0, 0, 0, 0, 0],
        laneFlashColors: ['#38bdf8', '#38bdf8', '#38bdf8', '#38bdf8', '#38bdf8'],
        laneMissFlashes: [0, 0, 0, 0, 0],
        coverEntry: initialSong ? this._getSongCoverEntry(initialSong) : null,
        score: 0,
        lives: 3,
        missedGood: 0,
        notesCaught: 0,
        vinylsCaught: 0,
        lastClassicGoodX: 240,
        elapsed: 0,
        lastDisplayedSec: -1,
        lastDisplayedPct: -1,
        spawnTimer: 0,
        invulnTimer: 0,
        missFlashTimer: 0,
        shakeTimer: 0,
        lastTs: 0,
        player: {
          x: 240,
          y: 430,
          w: 76,
          h: 122,
          tilt: 0,
          bounce: 0,
          pointerTargetX: null
        },
        keys: { left: false, right: false, touchLeft: false, touchRight: false },
        items: [],
        particles: [],
        popups: [],
        overlay,
        overlayCard,
        touchPad
      };

      this._setupCanvasHiDPI();
      this._bindMusicSelectEvents(overlayCard);
      this._bindCatchInputs();
      this._updateCatchHUD();
      this._drawCatchFrame(0);
    }

    _setupCanvasHiDPI() {
      const st = this.catchState;
      if (!st || !st.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      st.canvas.width = st.logicalW * dpr;
      st.canvas.height = st.logicalH * dpr;
      st.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    _bindCatchInputs() {
      const st = this.catchState;
      const canvas = st.canvas;

      this.stage.querySelector('#btnCatchBack')?.addEventListener('click', () => {
        if (window.soundFX?.playPop) window.soundFX.playPop(480);
        this.showMenu();
      });

      this.stage.querySelector('[data-sfx-toggle]')?.addEventListener('click', () => this._toggleSfxMute());

      this.stage.querySelector('#btnCatchPause')?.addEventListener('click', () => this._toggleCatchPause());
      const cornerPauseBtn = this.stage.querySelector('#btnCatchCornerPause');
      if (cornerPauseBtn) {
        const stopCanvasLeak = e => e.stopPropagation();
        cornerPauseBtn.addEventListener('touchstart', stopCanvasLeak, { passive: true });
        cornerPauseBtn.addEventListener('pointerdown', stopCanvasLeak);
        cornerPauseBtn.addEventListener('click', e => {
          e.stopPropagation();
          this._toggleCatchPause();
        });
      }

      this.stage.querySelector('#btnCatchLaunch')?.addEventListener('click', () => this._startCatchMatch());

      // Mouse movement inside canvas
      const mapClientXToLogical = clientX => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width) return st.logicalW / 2;
        return ((clientX - rect.left) / rect.width) * st.logicalW;
      };

      canvas.addEventListener('mousemove', e => {
        if (!st.running || st.paused) return;
        st.player.pointerTargetX = mapClientXToLogical(e.clientX);
      });

      canvas.addEventListener('mouseleave', () => {
        st.player.pointerTargetX = null;
      });

      // Touch drag directly on canvas
      canvas.addEventListener('touchstart', e => {
        if (!st.running || st.paused) return;
        if (e.touches && e.touches[0]) {
          st.player.pointerTargetX = mapClientXToLogical(e.touches[0].clientX);
        }
      }, { passive: true });

      canvas.addEventListener('touchmove', e => {
        if (!st.running || st.paused) return;
        if (e.touches && e.touches[0]) {
          st.player.pointerTargetX = mapClientXToLogical(e.touches[0].clientX);
          e.preventDefault();
        }
      }, { passive: false });

      canvas.addEventListener('touchend', () => {
        st.player.pointerTargetX = null;
      }, { passive: true });

      // Botones táctiles / clic continuo solo durante partida activa
      const bindHold = (el, keyName) => {
        if (!el) return;
        const start = e => {
          if (!st.running || st.paused) return;
          e.preventDefault();
          st.player.pointerTargetX = null;
          st.keys[keyName] = true;
          el.classList.add('is-pressed');
          if (el.setPointerCapture && e.pointerId !== undefined) {
            try { el.setPointerCapture(e.pointerId); } catch (err) {}
          }
        };
        const end = () => {
          st.keys[keyName] = false;
          el.classList.remove('is-pressed');
        };
        el.addEventListener('pointerdown', start);
        el.addEventListener('pointerup', end);
        el.addEventListener('pointercancel', end);
        el.addEventListener('lostpointercapture', end);
        el.addEventListener('contextmenu', e => e.preventDefault());
        window.addEventListener('blur', end);
      };
      bindHold(this.stage.querySelector('#btnTouchLeft'), 'touchLeft');
      bindHold(this.stage.querySelector('#btnTouchRight'), 'touchRight');
    }

    _setTouchPadVisible(visible) {
      const pad = this.catchState?.touchPad;
      if (!pad) return;
      pad.classList.toggle('is-active', !!visible);
      if (!visible && this.catchState) {
        this.catchState.keys.touchLeft = false;
        this.catchState.keys.touchRight = false;
        pad.querySelectorAll('.touch-dir-btn').forEach(b => b.classList.remove('is-pressed'));
      }
    }

    _startCatchMatch() {
      const st = this.catchState;
      if (!st) return;

      const song = this._getSelectedGameSong();
      st.running = true;
      st.paused = false;
      st.rhythmMode = !!song;
      st.song = song;
      st.songDuration = song ? this._getSongDurationSeconds(song) : 0;
      st.songFailedToLoad = false;
      st.songCompleted = false;
      st.finalProgress = null;
      st.rhythmClock = 0;
      st.lastSubBeat = -1;
      st.lastNoteLane = 2;
      st.rhythmPatternDir = Math.random() < 0.5 ? 1 : -1;
      st.rhythmNotesSpawned = 0;
      st.lastRhythmSpawnTime = -1;
      st.currentBarIdx = -1;
      st.currentBarPattern = RHYTHM_BAR_PATTERNS.soft[0];
      st.currentBarMotif = RHYTHM_LANE_MOTIFS[0];
      st.currentBarVy = 245;
      st.barStepCounter = 0;
      st.beatPulse = 0;
      st.laneFlashes = [0, 0, 0, 0, 0];
      st.laneFlashColors = ['#38bdf8', '#38bdf8', '#38bdf8', '#38bdf8', '#38bdf8'];
      st.laneMissFlashes = [0, 0, 0, 0, 0];
      st.coverEntry = song ? this._getSongCoverEntry(song) : null;
      if (song) {
        this._loadSongEnergyProfile(song);
      }

      st.score = 0;
      st.lives = 3;
      st.missedGood = 0;
      st.notesCaught = 0;
      st.vinylsCaught = 0;
      st.lastClassicGoodX = st.logicalW / 2;
      st.elapsed = 0;
      st.spawnTimer = 0.25;
      st.invulnTimer = 0;
      st.missFlashTimer = 0;
      st.shakeTimer = 0;
      st.items = [];
      st.particles = [];
      st.popups = [];
      st.player.x = st.logicalW / 2;
      st.player.tilt = 0;
      st.player.bounce = 0;
      st.player.pointerTargetX = null;
      st.lastTs = performance.now();

      st.overlay.classList.remove('active');
      this._setTouchPadVisible(true);
      st.lastDisplayedSec = -1;
      st.lastDisplayedPct = -1;
      this._updateCatchHUD();
      this._syncPauseButtons(true, false);

      this._shownGameMusicToast = false;
      this._startGameMusic();
      if (song && window.soundFX?.ensureContext) window.soundFX.ensureContext();
      if (window.soundFX?.playPop) window.soundFX.playPop(700);
      this._stopCatchLoop();
      const tick = ts => {
        if (!this.catchState || !this.catchState.running) return;
        const dt = Math.min(0.05, Math.max(0, (ts - st.lastTs) / 1000));
        st.lastTs = ts;
        if (!st.paused) {
          this._updateCatchLogic(dt);
        }
        this._drawCatchFrame(dt);
        this.catchRaf = requestAnimationFrame(tick);
      };
      this.catchRaf = requestAnimationFrame(tick);
    }

    _stopCatchLoop() {
      if (this.catchRaf) {
        cancelAnimationFrame(this.catchRaf);
        this.catchRaf = null;
      }
    }

    _syncPauseButtons(visible, isPaused) {
      const topBtn = this.stage.querySelector('#btnCatchPause');
      if (topBtn) {
        topBtn.style.display = visible ? 'inline-flex' : 'none';
        topBtn.textContent = isPaused ? '▶ Reanudar' : '⏸ Pausar';
        topBtn.classList.toggle('is-paused', !!isPaused);
      }
      const cornerBtn = this.stage.querySelector('#btnCatchCornerPause');
      if (cornerBtn) {
        cornerBtn.style.display = (visible && !isPaused) ? 'inline-flex' : 'none';
      }
    }

    _toggleCatchPause() {
      const st = this.catchState;
      if (!st || !st.running) return;
      if (st.paused) this._resumeCatchGame();
      else this._pauseCatchGame(false);
    }

    _pauseCatchGame(silent = false) {
      const st = this.catchState;
      if (!st || !st.running || st.paused) return;
      st.paused = true;
      this._pauseGameMusic();
      this._setTouchPadVisible(false);
      this._syncPauseButtons(true, true);
      const pauseHint = st.rhythmMode
        ? (this._mainPlayerPausedByGame
            ? 'Notas, temporizador y música del juego en pausa.<br />Tu reproductor principal se reanudará al terminar o volver al menú.'
            : 'Notas, temporizador y música del juego en pausa.')
        : 'Notas, obstáculos y temporizador en pausa.<br />Tu reproductor principal sigue sonando sin interrupciones.';
      st.overlayCard.innerHTML = `
        <h3>Juego en pausa</h3>
        <p class="catch-controls-hint">${pauseHint}</p>
        <div class="overlay-actions">
          <button class="btn-play-game" id="btnCatchResume">▶ Reanudar</button>
          <button class="btn-secondary-arcade" id="btnCatchQuit">← Volver al Menú</button>
        </div>
      `;
      st.overlay.classList.add('active');
      st.overlayCard.querySelector('#btnCatchResume')?.addEventListener('click', () => this._resumeCatchGame());
      st.overlayCard.querySelector('#btnCatchQuit')?.addEventListener('click', () => this.showMenu());
      if (!silent && window.soundFX?.playPop) window.soundFX.playPop(460);
    }

    _resumeCatchGame() {
      const st = this.catchState;
      if (!st || !st.running || !st.paused) return;
      st.paused = false;
      st.lastTs = performance.now();
      st.overlay.classList.remove('active');
      this._setTouchPadVisible(true);
      if (st.rhythmMode && this.selectedGameMusicId) {
        this._suspendMainPlayerForGame();
      }
      this._resumeGameMusic();
      this._syncPauseButtons(true, false);
      if (window.soundFX?.playPop) window.soundFX.playPop(620);
    }

    _formatCatchTime(seconds) {
      const total = Math.max(0, Math.floor(seconds || 0));
      const m = Math.floor(total / 60);
      const s = total % 60;
      return `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    _updateCatchHUD() {
      const st = this.catchState;
      if (!st) return;
      const scoreEl = this.stage.querySelector('#catchScoreVal');
      const levelLabelEl = this.stage.querySelector('#catchLevelLabel');
      const levelEl = this.stage.querySelector('#catchLevelVal');
      const timeLabelEl = this.stage.querySelector('#catchTimeLabel');
      const timeEl = this.stage.querySelector('#catchTimeVal');
      const timeSubEl = this.stage.querySelector('#catchTimeSub');
      const bestEl = this.stage.querySelector('#catchBestVal');
      const livesEl = this.stage.querySelector('#catchLivesVal');
      const missedEl = this.stage.querySelector('#catchMissedVal');
      const missedPill = missedEl?.closest('.hud-pill');

      if (scoreEl) scoreEl.textContent = String(st.score);

      if (st.rhythmMode) {
        const snapshot = this._getRhythmSnapshot(st);
        const progressInfo = this._getCatchSongProgress(st);
        const pct = Math.max(0, Math.min(100, Math.round(progressInfo.pct)));
        if (levelLabelEl) levelLabelEl.textContent = 'RITMO';
        if (levelEl) levelEl.textContent = `x${snapshot.intensityLevel}`;
        if (timeLabelEl) timeLabelEl.textContent = 'PROGRESO';
        if (timeEl) timeEl.textContent = `${pct}%`;
        if (timeSubEl) {
          timeSubEl.style.display = 'block';
          timeSubEl.textContent = `${this._formatCatchTime(progressInfo.current)}/${this._formatCatchTime(progressInfo.duration)}`;
        }
      } else {
        const level = 1 + Math.floor(st.score / 100);
        if (levelLabelEl) levelLabelEl.textContent = 'NIVEL';
        if (levelEl) levelEl.textContent = String(level);
        if (timeLabelEl) timeLabelEl.textContent = 'TIEMPO';
        if (timeEl) timeEl.textContent = this._formatCatchTime(st.elapsed);
        if (timeSubEl) timeSubEl.style.display = 'none';
      }

      if (bestEl) bestEl.textContent = String(Math.max(this.progress.catch.bestScore, st.score));
      if (livesEl) {
        livesEl.textContent = '❤️'.repeat(Math.max(0, st.lives)) + '🖤'.repeat(Math.max(0, 3 - st.lives));
      }
      if (missedEl) {
        const missed = Math.max(0, st.missedGood || 0);
        missedEl.textContent = `${missed}/3`;
        if (missedPill) {
          missedPill.classList.toggle('is-warn', missed === 1 || missed === 2);
          missedPill.classList.toggle('is-danger', missed >= 3);
        }
      }
    }

    _getCatchDifficulty(st) {
      // Sube progresivamente según el puntaje obtenido (modo clásico "Sin canción")
      return Math.min(1, st.score / 850);
    }

    _isTrapPlacementFair(st, tx, tvy) {
      const catchY = st.player.y + 18;
      const tCatch = (catchY + 36) / tvy;
      for (const item of st.items) {
        const isGood = item.type === 'note' || item.type === 'vinyl';
        if (isGood) {
          if (item.y < 145 && Math.abs(tx - item.x) < 80) return false;
          if (Math.abs(tvy - item.vy) <= 28 && Math.abs(tx - item.x) < 76 && item.y < 180) return false;
          const relV = tvy - item.vy;
          if (Math.abs(relV) > 1) {
            const tMeet = (item.y + 36) / relV;
            if (tMeet > 0) {
              const yMeet = -36 + tvy * tMeet;
              if (yMeet >= -40 && yMeet <= st.logicalH && Math.abs(tx - item.x) < 76) return false;
            }
          }
          const gCatch = (catchY - item.y) / Math.max(1, item.vy);
          if (Math.abs(tCatch - gCatch) < 0.36 && Math.abs(tx - item.x) < 86) return false;
        } else {
          if (item.y < 110 && Math.abs(tx - item.x) < 64) return false;
        }
      }
      return true;
    }

    _spawnCatchItem(spawnInterval = 0.7) {
      const st = this.catchState;
      const difficulty = this._getCatchDifficulty(st);
      const roll = Math.random();
      const badChance = 0.20 + difficulty * 0.24; // 20% -> 44% con mayor puntaje
      const vinylChance = 0.15;

      let type = 'note';
      if (roll < badChance) {
        type = Math.random() < 0.55 ? 'toxic-note' : 'cracked-vinyl';
      } else if (roll < badChance + vinylChance) {
        type = 'vinyl';
      }

      const margin = 44;
      const baseSpeed = type === 'vinyl' ? 225 : (type === 'toxic-note' || type === 'cracked-vinyl') ? 210 : 185;
      const vy = baseSpeed + difficulty * 235 + Math.random() * 42;
      const isTrap = type === 'toxic-note' || type === 'cracked-vinyl';

      let x = margin + Math.random() * (st.logicalW - margin * 2);
      if (isTrap) {
        let picked = false;
        for (let attempt = 0; attempt < 8; attempt++) {
          const candX = margin + Math.random() * (st.logicalW - margin * 2);
          if (this._isTrapPlacementFair(st, candX, vy)) {
            x = candX;
            picked = true;
            break;
          }
        }
        if (!picked) {
          type = 'note';
        }
      }

      if (type === 'note' || type === 'vinyl') {
        const maxReach = Math.max(150, 430 * spawnInterval * 1.15);
        const minX = Math.max(margin, st.lastClassicGoodX - maxReach);
        const maxX = Math.min(st.logicalW - margin, st.lastClassicGoodX + maxReach);
        x = minX + Math.random() * Math.max(20, maxX - minX);
        st.lastClassicGoodX = x;
      }

      st.items.push({
        type,
        x,
        y: -36,
        vy,
        vx: (Math.random() - 0.5) * (24 + difficulty * 32),
        radius: type === 'vinyl' || type === 'cracked-vinyl' ? 29 : 27,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * (3.2 + difficulty * 1.8),
        doubleBeam: Math.random() > 0.5
      });
    }

    _spawnRhythmStep(st, snapshot) {
      const beatPeriod = 60 / snapshot.bpm;
      const stepPeriod = beatPeriod / 4; // Rejilla de semicorcheas (16 pasos por compás 4/4)
      const targetStep = Math.floor(st.rhythmClock / stepPeriod);
      if (targetStep <= st.lastSubBeat) return;

      if (targetStep - st.lastSubBeat > 4) {
        st.lastSubBeat = targetStep - 1;
      }

      const progressInfo = this._getCatchSongProgress(st);

      for (let subBeatIdx = st.lastSubBeat + 1; subBeatIdx <= targetStep; subBeatIdx++) {
        st.lastSubBeat = subBeatIdx;
        const isBeat = subBeatIdx % 4 === 0;
        const isEighth = subBeatIdx % 2 === 0;
        if (isBeat) {
          st.beatPulse = 1;
        }

        const barIdx = Math.floor(subBeatIdx / 16);
        const stepInBar = ((subBeatIdx % 16) + 16) % 16;

        // Al iniciar cada compás 4/4, elegir patrón rítmico con frases, golpes seguidos y pausas reales
        if (barIdx !== st.currentBarIdx) {
          st.currentBarIdx = barIdx;
          const isPhraseCadence = barIdx > 0 && barIdx % 4 === 3 && snapshot.energy < 0.85;
          const pool = isPhraseCadence
            ? RHYTHM_BAR_PATTERNS.cadence
            : snapshot.energy >= 0.66
              ? RHYTHM_BAR_PATTERNS.high
              : snapshot.energy >= 0.42
                ? RHYTHM_BAR_PATTERNS.groove
                : RHYTHM_BAR_PATTERNS.soft;
          st.currentBarPattern = pool[(barIdx + Math.floor(snapshot.energy * 5)) % pool.length];
          st.currentBarMotif = RHYTHM_LANE_MOTIFS[barIdx % RHYTHM_LANE_MOTIFS.length];
          st.currentBarVy = Math.min(345, Math.max(215, 215 + (snapshot.bpm - 80) * 1.5 + snapshot.energy * 65));
          st.barStepCounter = 0;
          if (barIdx % 2 === 1) {
            st.rhythmPatternDir = -st.rhythmPatternDir;
          }
        }

        // Respetar estrictamente los silencios (0) del patrón para sentir pausas musicales
        if (st.currentBarPattern[stepInBar] !== 1) continue;

        const stepTime = subBeatIdx * stepPeriod;
        const timeSinceLast = st.lastRhythmSpawnTime < 0 ? 999 : (stepTime - st.lastRhythmSpawnTime);
        if (timeSinceLast < 0.155) continue;

        const vy = st.currentBarVy || 245;
        const fallTime = (RHYTHM_HIT_Y + 36) / vy;
        if (progressInfo.duration - progressInfo.current <= Math.max(1.45, fallTime + 0.45)) {
          continue;
        }

        st.lastRhythmSpawnTime = stepTime;

        // Avanzar en el motivo melódico respetando alcance físico (en golpes rápidos repite o cambia a carril contiguo)
        const rawStep = st.currentBarMotif[st.barStepCounter % st.currentBarMotif.length] * (st.rhythmPatternDir || 1);
        st.barStepCounter += 1;

        const safeMoveTime = Math.max(0, timeSinceLast - 0.045);
        const maxReachLanes = Math.max(0, Math.min(2, Math.floor((450 * Math.min(safeMoveTime, 0.9)) / 86)));
        const step = maxReachLanes === 0 ? 0 : Math.max(-maxReachLanes, Math.min(maxReachLanes, rawStep));
        let laneIdx = st.lastNoteLane + step;

        if (laneIdx >= RHYTHM_LANES.length) {
          st.rhythmPatternDir = -1;
          laneIdx = Math.max(0, st.lastNoteLane - Math.min(1, maxReachLanes));
        } else if (laneIdx < 0) {
          st.rhythmPatternDir = 1;
          laneIdx = Math.min(RHYTHM_LANES.length - 1, st.lastNoteLane + Math.min(1, maxReachLanes));
        }

        const isGoldenBeat = (barIdx > 0 && barIdx % 2 === 0 && stepInBar === 0) ||
          (snapshot.onset > 0.65 && st.rhythmNotesSpawned % 7 === 6);
        const mainType = isGoldenBeat ? 'vinyl' : 'note';
        const seqIdx = st.rhythmNotesSpawned;
        const yOffset = Math.max(0, st.rhythmClock - stepTime) * vy;

        st.lastNoteLane = laneIdx;
        st.rhythmNotesSpawned += 1;

        st.items.push({
          type: mainType,
          laneIdx,
          seqIdx,
          x: RHYTHM_LANES[laneIdx],
          y: -36 + yOffset,
          vy,
          vx: 0,
          radius: mainType === 'vinyl' ? 28 : 26,
          rot: 0,
          rotSpeed: mainType === 'vinyl' ? 2.2 : 0,
          doubleBeam: !isEighth || snapshot.energy > 0.62
        });
      }
    }

    _emitCatchParticles(x, y, color, count = 10) {
      const st = this.catchState;
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 60 + Math.random() * 140;
        st.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 40,
          life: 0.45 + Math.random() * 0.25,
          maxLife: 0.65,
          size: 3 + Math.random() * 3.5,
          color
        });
      }
    }

    _addPopup(x, y, text, color) {
      this.catchState.popups.push({
        x,
        y,
        text,
        color,
        life: 0.75,
        maxLife: 0.75
      });
    }

    _completeRhythmVictory() {
      const st = this.catchState;
      if (!st || !st.running || st.songCompleted) return;
      if (st.lives < 1 || st.missedGood >= 3) return;
      st.songCompleted = true;
      this._finishCatchMatch(true, 'victory');
    }

    _updateCatchLogic(dt) {
      const st = this.catchState;
      let rhythmSnapshot = null;

      if (st.rhythmMode) {
        const audio = this.gameAudio;
        const isSameSong = audio && audio.getAttribute('data-song-id') === (st.song?.id || '');
        const audioPlaying = !!(
          audio &&
          isSameSong &&
          !st.songFailedToLoad &&
          !audio.error &&
          !audio.paused &&
          Number.isFinite(audio.currentTime) &&
          audio.currentTime > 0
        );

        if (audioPlaying) {
          st.elapsed = audio.currentTime;
          const drift = audio.currentTime - st.rhythmClock;
          if (Math.abs(drift) > 0.22) {
            st.rhythmClock = audio.currentTime;
          } else {
            st.rhythmClock += dt + drift * Math.min(1, dt * 6);
          }
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            st.songDuration = audio.duration;
          }
        } else {
          st.elapsed += dt;
          st.rhythmClock += dt;
        }

        const progressInfo = this._getCatchSongProgress(st);
        if (progressInfo.duration > 0 && progressInfo.current >= progressInfo.duration - 0.08) {
          if (st.lives >= 1 && st.missedGood < 3) {
            this._completeRhythmVictory();
            return;
          }
        }

        rhythmSnapshot = this._getRhythmSnapshot(st);
        if (st.beatPulse > 0) {
          st.beatPulse = Math.max(0, st.beatPulse - dt * 3.8);
        }
      } else {
        st.elapsed += dt;
      }

      const progressInfo = st.rhythmMode ? this._getCatchSongProgress(st) : null;
      const displayedTime = st.rhythmMode ? progressInfo.current : st.elapsed;
      const currentSec = Math.floor(displayedTime);
      const currentPct = st.rhythmMode ? Math.round(progressInfo.pct) : -1;
      if (currentSec !== st.lastDisplayedSec || currentPct !== st.lastDisplayedPct) {
        st.lastDisplayedSec = currentSec;
        st.lastDisplayedPct = currentPct;
        this._updateCatchHUD();
      }
      if (st.invulnTimer > 0) st.invulnTimer = Math.max(0, st.invulnTimer - dt);
      if (st.missFlashTimer > 0) st.missFlashTimer = Math.max(0, st.missFlashTimer - dt);
      if (st.shakeTimer > 0) st.shakeTimer = Math.max(0, st.shakeTimer - dt);
      if (st.player.bounce > 0) st.player.bounce = Math.max(0, st.player.bounce - dt * 5);
      if (st.laneFlashes) {
        for (let l = 0; l < st.laneFlashes.length; l++) {
          if (st.laneFlashes[l] > 0) st.laneFlashes[l] = Math.max(0, st.laneFlashes[l] - dt * 3.6);
          if (st.laneMissFlashes[l] > 0) st.laneMissFlashes[l] = Math.max(0, st.laneMissFlashes[l] - dt * 3.2);
        }
      }

      // Movimiento del jugador (normal de lado a lado sin deformación)
      const moveSpeed = 450;
      const prevX = st.player.x;
      const moveLeft = st.keys.left || st.keys.touchLeft;
      const moveRight = st.keys.right || st.keys.touchRight;

      if (moveLeft && !moveRight) {
        st.player.x -= moveSpeed * dt;
      } else if (moveRight && !moveLeft) {
        st.player.x += moveSpeed * dt;
      } else if (st.player.pointerTargetX !== null) {
        const diff = st.player.pointerTargetX - st.player.x;
        st.player.x += diff * Math.min(1, dt * 20);
      }

      const halfW = st.player.w / 2 + 8;
      st.player.x = Math.max(halfW, Math.min(st.logicalW - halfW, st.player.x));

      const dx = (st.player.x - prevX) / Math.max(dt, 0.001);
      const targetTilt = Math.max(-0.08, Math.min(0.08, dx * 0.00022));
      st.player.tilt += (targetTilt - st.player.tilt) * Math.min(1, dt * 14);

      // Spawn de objetos: carriles rítmicos (sin trampas) O modo clásico ("Sin canción")
      if (st.rhythmMode && rhythmSnapshot) {
        this._spawnRhythmStep(st, rhythmSnapshot);
      } else {
        const difficulty = this._getCatchDifficulty(st);
        const spawnInterval = Math.max(0.26, 0.86 - difficulty * 0.54);
        st.spawnTimer -= dt;
        if (st.spawnTimer <= 0) {
          this._spawnCatchItem(spawnInterval);
          st.spawnTimer = spawnInterval;
        }
      }

      if (st.rhythmMode) {
        // Modo rítmico por carriles y línea de acierto (sin trampas)
        for (let i = st.items.length - 1; i >= 0; i--) {
          const item = st.items[i];
          item.x += item.vx * dt;
          item.y += item.vy * dt;
          item.rot += item.rotSpeed * dt;

          const inCaptureBand = item.y >= RHYTHM_HIT_Y - 34 && item.y <= RHYTHM_HIT_Y + 36;
          const playerInLane = Math.abs(st.player.x - item.x) <= 44;
          const justEnteredLane = Math.abs(prevX - item.x) > 44 && playerInLane;
          const onSweetSpot = item.y >= RHYTHM_HIT_Y - 12;

          if (inCaptureBand && playerInLane && (onSweetSpot || justEnteredLane)) {
            const distToLine = Math.abs(item.y - RHYTHM_HIT_Y);
            const isPerfect = distToLine <= 18;
            const laneIdx = item.laneIdx !== undefined
              ? item.laneIdx
              : RHYTHM_LANES.reduce((best, lx, idx) => Math.abs(lx - item.x) < Math.abs(RHYTHM_LANES[best] - item.x) ? idx : best, 0);

            if (item.type === 'vinyl') {
              const pts = isPerfect ? 30 : 25;
              st.score += pts;
              st.vinylsCaught += 1;
              st.player.bounce = 0.85;
              st.laneFlashes[laneIdx] = 1;
              st.laneFlashColors[laneIdx] = '#facc15';
              this._emitCatchParticles(item.x, RHYTHM_HIT_Y, '#facc15', isPerfect ? 18 : 12);
              this._addPopup(
                item.x,
                RHYTHM_HIT_Y - 18,
                isPerfect ? `¡Perfecto! +${pts} 💿` : `¡Bien! +${pts} 💿`,
                isPerfect ? '#fef08a' : '#fde047'
              );
              if (window.soundFX?.playRhythmHit) {
                window.soundFX.playRhythmHit(laneIdx, true, isPerfect, item.seqIdx ?? 0);
              } else if (window.soundFX?.playCatchVinyl) {
                window.soundFX.playCatchVinyl();
              }
            } else {
              const pts = isPerfect ? 15 : 10;
              st.score += pts;
              st.notesCaught += 1;
              st.player.bounce = 0.7;
              st.laneFlashes[laneIdx] = 1;
              st.laneFlashColors[laneIdx] = isPerfect ? '#7dd3fc' : '#38bdf8';
              this._emitCatchParticles(item.x, RHYTHM_HIT_Y, isPerfect ? '#bae6fd' : '#38bdf8', isPerfect ? 14 : 9);
              this._addPopup(
                item.x,
                RHYTHM_HIT_Y - 16,
                isPerfect ? `¡Perfecto! +${pts} ♪` : `¡Bien! +${pts} ♪`,
                isPerfect ? '#bae6fd' : '#7dd3fc'
              );
              if (window.soundFX?.playRhythmHit) {
                window.soundFX.playRhythmHit(laneIdx, false, isPerfect, item.seqIdx ?? 0);
              } else if (window.soundFX?.playCatchNote) {
                window.soundFX.playCatchNote();
              }
            }

            st.items.splice(i, 1);
            this._updateCatchHUD();
            continue;
          }

          if (item.y > RHYTHM_HIT_Y + 42) {
            const laneIdx = item.laneIdx !== undefined
              ? item.laneIdx
              : RHYTHM_LANES.reduce((best, lx, idx) => Math.abs(lx - item.x) < Math.abs(RHYTHM_LANES[best] - item.x) ? idx : best, 0);
            st.items.splice(i, 1);
            st.missedGood += 1;
            st.missFlashTimer = 0.28;
            if (st.laneMissFlashes) st.laneMissFlashes[laneIdx] = 1;
            this._emitCatchParticles(item.x, RHYTHM_HIT_Y + 12, '#f97316', 8);
            this._addPopup(
              Math.max(66, Math.min(st.logicalW - 66, item.x)),
              RHYTHM_HIT_Y + 14,
              `¡Pasó! (${st.missedGood}/3)`,
              '#fb923c'
            );
            if (window.soundFX?.playWrong) window.soundFX.playWrong();
            this._updateCatchHUD();

            if (st.missedGood >= 3) {
              this._finishCatchMatch(false, 'missed');
              return;
            }
          }
        }
      } else {
        // Hitbox del Mini Milo J (modo clásico "Sin canción")
        const hitLeft = st.player.x - st.player.w * 0.38;
        const hitRight = st.player.x + st.player.w * 0.38;
        const hitTop = st.player.y + 8;
        const hitBottom = st.player.y + st.player.h - 6;

        for (let i = st.items.length - 1; i >= 0; i--) {
          const item = st.items[i];
          item.x += item.vx * dt;
          item.y += item.vy * dt;
          item.rot += item.rotSpeed * dt;

          if (item.x < 24 || item.x > st.logicalW - 24) {
            item.vx *= -1;
            item.x = Math.max(24, Math.min(st.logicalW - 24, item.x));
          }

          // Colisión círculo vs rectángulo
          const closestX = Math.max(hitLeft, Math.min(item.x, hitRight));
          const closestY = Math.max(hitTop, Math.min(item.y, hitBottom));
          const distSq = (item.x - closestX) ** 2 + (item.y - closestY) ** 2;

          if (distSq <= (item.radius * 0.92) ** 2) {
            if (item.type === 'note') {
              st.score += 10;
              st.notesCaught += 1;
              st.player.bounce = 1;
              this._emitCatchParticles(item.x, item.y, '#38bdf8', 10);
              this._addPopup(item.x, item.y - 10, '+10 ♪', '#0284c7');
              if (window.soundFX?.playCatchNote) window.soundFX.playCatchNote();
            } else if (item.type === 'vinyl') {
              st.score += 25;
              st.vinylsCaught += 1;
              st.player.bounce = 1.25;
              this._emitCatchParticles(item.x, item.y, '#facc15', 16);
              this._addPopup(item.x, item.y - 12, '+25 💿', '#b45309');
              if (window.soundFX?.playCatchVinyl) window.soundFX.playCatchVinyl();
            } else if (item.type === 'toxic-note' || item.type === 'cracked-vinyl') {
              if (st.invulnTimer <= 0) {
                st.lives -= 1;
                st.invulnTimer = 0.95;
                st.shakeTimer = 0.28;
                this._emitCatchParticles(item.x, item.y, '#a855f7', 12);
                this._emitCatchParticles(item.x, item.y, '#84cc16', 6);
                const msg = item.type === 'cracked-vinyl' ? '¡Disco roto! -1 ❤️' : '¡Nota tóxica! -1 ❤️';
                this._addPopup(item.x, item.y - 10, msg, '#7e22ce');
                if (window.soundFX?.playHitObstacle) window.soundFX.playHitObstacle();

                if (st.lives <= 0) {
                  st.items.splice(i, 1);
                  this._updateCatchHUD();
                  this._finishCatchMatch(false, 'lives');
                  return;
                }
              }
            }

            st.items.splice(i, 1);
            this._updateCatchHUD();
            continue;
          }

          const isGoodItem = item.type === 'note' || item.type === 'vinyl';
          if (isGoodItem && item.y >= st.logicalH - 18) {
            st.items.splice(i, 1);
            st.missedGood += 1;
            st.missFlashTimer = 0.28;
            this._emitCatchParticles(item.x, st.logicalH - 28, '#f97316', 8);
            this._addPopup(
              Math.max(66, Math.min(st.logicalW - 66, item.x)),
              st.logicalH - 42,
              `¡Pasó! (${st.missedGood}/3)`,
              '#fb923c'
            );
            if (window.soundFX?.playWrong) window.soundFX.playWrong();
            this._updateCatchHUD();

            if (st.missedGood >= 3) {
              this._finishCatchMatch(false, 'missed');
              return;
            }
            continue;
          }

          if (item.y > st.logicalH + 40) {
            st.items.splice(i, 1);
          }
        }
      }

      // Actualizar partículas
      for (let i = st.particles.length - 1; i >= 0; i--) {
        const pt = st.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 260 * dt;
        pt.life -= dt;
        if (pt.life <= 0) st.particles.splice(i, 1);
      }

      // Actualizar textos flotantes
      for (let i = st.popups.length - 1; i >= 0; i--) {
        const pop = st.popups[i];
        pop.y -= 44 * dt;
        pop.life -= dt;
        if (pop.life <= 0) st.popups.splice(i, 1);
      }
    }

    _finishCatchMatch(isVictory = false, reason = 'lives') {
      const st = this.catchState;
      const preStopProgress = st.rhythmMode
        ? (isVictory
            ? { current: st.songDuration || 1, duration: st.songDuration || 1, ratio: 1, pct: 100 }
            : this._getCatchSongProgress(st))
        : null;
      if (preStopProgress) {
        st.finalProgress = preStopProgress;
      }

      st.running = false;
      this._stopCatchLoop();
      this._stopGameMusic();
      this._restoreMainPlayerAfterGame();
      this._setTouchPadVisible(false);
      this._syncPauseButtons(false, false);

      if (isVictory) {
        if (window.soundFX?.playChime) window.soundFX.playChime();
      } else {
        if (window.soundFX?.playGameOver) window.soundFX.playGameOver();
      }

      const prevBest = this.progress.catch.bestScore;
      const isNewRecord = st.score > prevBest;

      this.progress.totalPoints += st.score;
      this.progress.gamesPlayed += 1;
      this.progress.catch.gamesPlayed += 1;
      this.progress.catch.notesCaught += st.notesCaught;
      this.progress.catch.vinylsCaught += st.vinylsCaught;
      if (isNewRecord) this.progress.catch.bestScore = st.score;
      saveProgress(this.progress);

      const sprite = this._getSpriteInfo();
      const songTitle = st.song?.title || '';
      const coverUrl = st.song?.coverUrl || '';
      const pctDone = st.rhythmMode && preStopProgress
        ? Math.max(0, Math.min(100, Math.round(preStopProgress.pct)))
        : 0;

      if (st.rhythmMode) {
        this._drawCatchFrame();
      }

      const victoryBadge = isVictory
        ? '<div class="victory-pill">🏆 ¡CANCIÓN COMPLETADA!</div>'
        : (reason === 'missed'
            ? '<div class="defeat-reason-pill">⚠️ Dejaste pasar 3 notas o discos buenos</div>'
            : '<div class="defeat-reason-pill">💔 Te quedaste sin vidas</div>');
      const songSummaryHTML = isVictory && st.song
        ? `
          <div class="victory-song-banner">
            ${coverUrl ? `<img src="${coverUrl}" alt="${songTitle}" class="victory-song-cover" onerror="this.style.display='none'" />` : ''}
            <div class="victory-song-meta">
              <strong>${songTitle}</strong>
              <span>Completada con ${st.lives} ${st.lives === 1 ? 'vida' : 'vidas'} ❤️</span>
            </div>
          </div>
        `
        : '';

      st.overlayCard.innerHTML = `
        <div class="overlay-char-wrap ${sprite.isOpaqueRect ? 'is-circular-badge' : 'is-cutout'}">
          <img src="${sprite.src}" alt="Mini Milo J" class="arcade-milo-sprite" draggable="false" />
        </div>
        ${victoryBadge}
        ${isNewRecord ? '<div class="new-record-pill">🏆 ¡NUEVO RÉCORD PERSONAL!</div>' : ''}
        <h3>${isVictory ? '¡Victoria!' : '¡Fin de la partida!'}</h3>
        ${songSummaryHTML}
        <div class="gameover-score-big">${st.score} <span>pts</span></div>
        <div class="gameover-breakdown">
          <span>🎵 Notas: <strong>${st.notesCaught}</strong></span>
          <span>💿 Vinilos: <strong>${st.vinylsCaught}</strong></span>
          ${st.rhythmMode ? `<span>⏱ Progreso: <strong>${pctDone}%</strong></span>` : ''}
          <span>⚠️ Pasadas: <strong>${st.missedGood}/3</strong></span>
          ${isVictory ? `<span>❤️ Vidas: <strong>${st.lives}/3</strong></span>` : ''}
          <span class="breakdown-inline-icon">${TROPHY_ICON_SVG(16)} Total acumulado: <strong>${this.progress.totalPoints}</strong></span>
        </div>
        ${this._buildMusicSelectHTML()}
        <div class="overlay-actions">
          <button class="btn-play-game" id="btnCatchReplay">${REPLAY_ICON_SVG(18)}<span>Jugar de nuevo</span></button>
          <button class="btn-secondary-arcade" id="btnCatchToMenu">← Volver al Menú</button>
        </div>
      `;
      st.overlay.classList.add('active');
      this._bindMusicSelectEvents(st.overlayCard);
      st.overlayCard.querySelector('#btnCatchReplay')?.addEventListener('click', () => this._startCatchMatch());
      st.overlayCard.querySelector('#btnCatchToMenu')?.addEventListener('click', () => this.showMenu());
    }

    _drawCatchFrame() {
      const st = this.catchState;
      if (!st || !st.ctx) return;
      const ctx = st.ctx;
      const W = st.logicalW;
      const H = st.logicalH;

      ctx.save();
      if (st.shakeTimer > 0) {
        const mag = (st.shakeTimer / 0.28) * 6;
        ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      }

      if (st.rhythmMode) {
        // Fondo con portada de la canción elegida + velo suave para alto contraste
        const cover = st.coverEntry;
        if (cover && cover.loaded && cover.img && cover.img.naturalWidth > 0) {
          const img = cover.img;
          const zoom = st.song?.coverCrop ? 1.12 : 1.0;
          const scale = Math.max(W / img.naturalWidth, H / img.naturalHeight) * zoom;
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
        } else {
          const fallbackGrad = ctx.createLinearGradient(0, 0, 0, H);
          fallbackGrad.addColorStop(0, '#0c4a6e');
          fallbackGrad.addColorStop(1, '#0f172a');
          ctx.fillStyle = fallbackGrad;
          ctx.fillRect(0, 0, W, H);
        }

        // Velo de oscurecimiento suave para preservar legibilidad de notas y obstáculos
        const veil = ctx.createLinearGradient(0, 0, 0, H);
        veil.addColorStop(0, 'rgba(8, 17, 38, 0.50)');
        veil.addColorStop(0.55, 'rgba(12, 22, 48, 0.56)');
        veil.addColorStop(1, 'rgba(8, 17, 38, 0.74)');
        ctx.fillStyle = veil;
        ctx.fillRect(0, 0, W, H);

        // Carriles/columnas rítmicas + zona/línea de acierto
        const colHalfW = 37;
        const activeLaneIdx = RHYTHM_LANES.reduce(
          (best, lx, idx) => Math.abs(lx - st.player.x) < Math.abs(RHYTHM_LANES[best] - st.player.x) ? idx : best,
          0
        );

        // Banda de impacto horizontal
        const hitZoneGrad = ctx.createLinearGradient(0, RHYTHM_HIT_Y - 26, 0, RHYTHM_HIT_Y + 26);
        hitZoneGrad.addColorStop(0, 'rgba(56, 189, 248, 0.0)');
        hitZoneGrad.addColorStop(0.5, `rgba(56, 189, 248, ${(0.18 + (st.beatPulse || 0) * 0.1).toFixed(3)})`);
        hitZoneGrad.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
        ctx.fillStyle = hitZoneGrad;
        ctx.fillRect(14, RHYTHM_HIT_Y - 26, W - 28, 52);

        for (let idx = 0; idx < RHYTHM_LANES.length; idx++) {
          const lx = RHYTHM_LANES[idx];
          const isActiveLane = idx === activeLaneIdx;
          const flash = st.laneFlashes ? st.laneFlashes[idx] : 0;
          const missFlash = st.laneMissFlashes ? st.laneMissFlashes[idx] : 0;

          // Fondo de columna
          ctx.fillStyle = flash > 0
            ? `rgba(56, 189, 248, ${(0.10 + flash * 0.18).toFixed(3)})`
            : missFlash > 0
              ? `rgba(249, 115, 22, ${(0.08 + missFlash * 0.16).toFixed(3)})`
              : isActiveLane
                ? 'rgba(56, 189, 248, 0.12)'
                : 'rgba(15, 23, 42, 0.22)';
          ctx.fillRect(lx - colHalfW, 42, colHalfW * 2, RHYTHM_HIT_Y - 42 + 12);

          // Bordes sutiles de carril
          ctx.strokeStyle = isActiveLane
            ? 'rgba(125, 211, 252, 0.42)'
            : `rgba(186, 230, 253, ${(0.14 + (st.beatPulse || 0) * 0.08).toFixed(3)})`;
          ctx.lineWidth = isActiveLane ? 1.6 : 1;
          ctx.strokeRect(lx - colHalfW, 42, colHalfW * 2, RHYTHM_HIT_Y - 42 + 12);
        }

        // Línea horizontal de acierto/captura
        ctx.strokeStyle = st.beatPulse > 0.35 ? 'rgba(186, 230, 253, 0.85)' : 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(18, RHYTHM_HIT_Y);
        ctx.lineTo(W - 18, RHYTHM_HIT_Y);
        ctx.stroke();

        // Receptores circulares de cada carril en la línea de acierto
        for (let idx = 0; idx < RHYTHM_LANES.length; idx++) {
          const lx = RHYTHM_LANES[idx];
          const isActiveLane = idx === activeLaneIdx;
          const flash = st.laneFlashes ? st.laneFlashes[idx] : 0;
          const missFlash = st.laneMissFlashes ? st.laneMissFlashes[idx] : 0;
          const flashColor = st.laneFlashColors ? st.laneFlashColors[idx] : '#7dd3fc';
          const baseRadius = 21 + (st.beatPulse || 0) * 2;

          ctx.save();
          if (flash > 0) {
            ctx.strokeStyle = flashColor;
            ctx.globalAlpha = flash * 0.85;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(lx, RHYTHM_HIT_Y, baseRadius + (1 - flash) * 18, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }

          ctx.fillStyle = missFlash > 0
            ? `rgba(249, 115, 22, ${(0.35 * missFlash).toFixed(3)})`
            : flash > 0
              ? 'rgba(125, 211, 252, 0.34)'
              : isActiveLane
                ? 'rgba(56, 189, 248, 0.28)'
                : 'rgba(15, 23, 42, 0.45)';
          ctx.strokeStyle = missFlash > 0
            ? '#fb923c'
            : flash > 0
              ? flashColor
              : isActiveLane
                ? '#bae6fd'
                : 'rgba(125, 211, 252, 0.48)';
          ctx.lineWidth = isActiveLane || flash > 0 ? 2.6 : 1.6;
          ctx.beginPath();
          ctx.arc(lx, RHYTHM_HIT_Y, baseRadius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }

        // Barra superior de progreso de la canción (deja espacio al botón de pausa en la esquina)
        const progressInfo = this._getCatchSongProgress(st);
        const progress = progressInfo.ratio;
        const progressPct = Math.round(progressInfo.pct);
        const barRightPad = (st.running && !st.paused) ? 94 : 14;
        const barW = Math.max(160, W - 14 - barRightPad);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.62)';
        ctx.fillRect(14, 10, barW, 24);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.lineWidth = 1;
        ctx.strokeRect(14, 10, barW, 24);

        ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.fillRect(15, 11, Math.max(0, (barW - 2) * progress), 22);

        ctx.fillStyle = '#f8fafc';
        ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`🎵 ${st.song?.title || ''}`, 22, 26);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#7dd3fc';
        ctx.fillText(`${progressPct}%`, 14 + barW - 8, 26);

        // Piso translúcido estilo escenario rítmico
        ctx.fillStyle = 'rgba(12, 34, 68, 0.78)';
        ctx.fillRect(0, H - 28, W, 28);
        ctx.strokeStyle = st.beatPulse > 0.35 ? '#7dd3fc' : '#38bdf8';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(0, H - 28);
        ctx.lineTo(W, H - 28);
        ctx.stroke();
      } else {
        // Fondo cielo pastel estilo Milo J (Modo clásico "Sin canción")
        const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
        bgGrad.addColorStop(0, '#e0f2fe');
        bgGrad.addColorStop(0.65, '#f2f8ff');
        bgGrad.addColorStop(1, '#dbeafe');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // Detalles sutiles de nubes y estrellas
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(76, 86, 30, 0, Math.PI * 2);
        ctx.arc(105, 80, 36, 0, Math.PI * 2);
        ctx.arc(136, 88, 26, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(365, 130, 24, 0, Math.PI * 2);
        ctx.arc(392, 124, 30, 0, Math.PI * 2);
        ctx.arc(418, 132, 22, 0, Math.PI * 2);
        ctx.fill();

        // Marca de agua sutil
        ctx.fillStyle = 'rgba(2, 132, 199, 0.08)';
        ctx.font = '800 48px "Bebas Neue", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('166 · MORÓN', W / 2, H * 0.45);

        // Piso de escenario
        ctx.fillStyle = '#bae6fd';
        ctx.fillRect(0, H - 28, W, 28);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, H - 28);
        ctx.lineTo(W, H - 28);
        ctx.stroke();
      }

      // Dibujar ítems cayendo (con halo de contraste sobre portadas oscuras)
      for (const item of st.items) {
        ctx.save();
        ctx.translate(item.x, item.y);

        if (st.rhythmMode && Math.abs(item.y - RHYTHM_HIT_Y) <= 44) {
          const proximity = 1 - Math.abs(item.y - RHYTHM_HIT_Y) / 44;
          ctx.save();
          ctx.strokeStyle = item.type === 'vinyl'
            ? `rgba(250, 204, 21, ${(0.35 + proximity * 0.55).toFixed(3)})`
            : `rgba(125, 211, 252, ${(0.35 + proximity * 0.55).toFixed(3)})`;
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(0, 0, 25 + proximity * 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        if (item.type === 'note') {
          ctx.rotate(Math.sin(item.rot) * 0.22);
          ctx.scale(1.42, 1.42);
          if (st.rhythmMode) {
            ctx.shadowColor = 'rgba(125, 211, 252, 0.9)';
            ctx.shadowBlur = 10;
          }
          const noteGrad = ctx.createLinearGradient(-14, -18, 14, 18);
          noteGrad.addColorStop(0, st.rhythmMode ? '#7dd3fc' : '#38bdf8');
          noteGrad.addColorStop(1, '#0284c7');
          ctx.fillStyle = noteGrad;
          ctx.strokeStyle = st.rhythmMode ? '#ffffff' : '#0f172a';
          ctx.lineWidth = 2.4;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';

          if (item.doubleBeam) {
            ctx.beginPath();
            ctx.moveTo(-6, 10);
            ctx.lineTo(-6, -13);
            ctx.lineTo(11, -17);
            ctx.lineTo(11, 6);
            ctx.lineWidth = 4.4;
            ctx.strokeStyle = st.rhythmMode ? '#ffffff' : '#0f172a';
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(-6, 10);
            ctx.lineTo(-6, -13);
            ctx.lineTo(11, -17);
            ctx.lineTo(11, 6);
            ctx.lineWidth = 2.8;
            ctx.strokeStyle = st.rhythmMode ? '#38bdf8' : '#0284c7';
            ctx.stroke();

            ctx.lineWidth = 2.2;
            ctx.strokeStyle = st.rhythmMode ? '#ffffff' : '#0f172a';
            ctx.beginPath();
            ctx.ellipse(-10, 11, 6.8, 5, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(7, 7, 6.8, 5, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.ellipse(-4, 10, 7.8, 5.8, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(2, 9);
            ctx.lineTo(2, -16);
            ctx.quadraticCurveTo(14, -12, 12, -2);
            ctx.lineWidth = 4.8;
            ctx.strokeStyle = st.rhythmMode ? '#ffffff' : '#0f172a';
            ctx.stroke();

            ctx.lineWidth = 2.8;
            ctx.strokeStyle = '#38bdf8';
            ctx.stroke();
          }
        } else if (item.type === 'vinyl') {
          ctx.rotate(item.rot);
          ctx.scale(1.38, 1.38);
          if (st.rhythmMode) {
            ctx.shadowColor = 'rgba(250, 204, 21, 0.85)';
            ctx.shadowBlur = 12;
          }
          const gold = ctx.createRadialGradient(-5, -5, 2, 0, 0, 21);
          gold.addColorStop(0, '#fef9c3');
          gold.addColorStop(0.5, '#facc15');
          gold.addColorStop(1, '#ca8a04');
          ctx.fillStyle = gold;
          ctx.strokeStyle = st.rhythmMode ? '#fef9c3' : '#0f172a';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, 0, 20.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(0, 0, 14.5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = '#0284c7';
          ctx.beginPath();
          ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(0, 0, 2.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(-9, -9, 2.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (item.type === 'toxic-note') {
          ctx.rotate(Math.sin(item.rot) * 0.35);
          ctx.scale(1.42, 1.42);
          if (st.rhythmMode) {
            ctx.shadowColor = 'rgba(190, 242, 100, 0.85)';
            ctx.shadowBlur = 10;
          }

          ctx.strokeStyle = '#a3e635';
          ctx.lineWidth = 2.3;
          for (let s = 0; s < 5; s++) {
            const ang = (Math.PI * 2 * s) / 5 + 0.3;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * 11, 5 + Math.sin(ang) * 9);
            ctx.lineTo(Math.cos(ang) * 18, 5 + Math.sin(ang) * 15);
            ctx.stroke();
          }

          const toxicGrad = ctx.createLinearGradient(-12, -16, 12, 16);
          toxicGrad.addColorStop(0, '#a855f7');
          toxicGrad.addColorStop(0.65, '#7e22ce');
          toxicGrad.addColorStop(1, '#84cc16');

          ctx.fillStyle = toxicGrad;
          ctx.strokeStyle = st.rhythmMode ? '#bef264' : '#3b0764';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(-4, 9, 8, 6, -0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(2, 8);
          ctx.lineTo(2, -16);
          ctx.lineTo(13, -10);
          ctx.lineWidth = 4.8;
          ctx.strokeStyle = st.rhythmMode ? '#bef264' : '#3b0764';
          ctx.stroke();
          ctx.lineWidth = 2.8;
          ctx.strokeStyle = '#c084fc';
          ctx.stroke();

          ctx.strokeStyle = '#bef264';
          ctx.lineWidth = 1.9;
          ctx.beginPath();
          ctx.moveTo(-8, 6);
          ctx.lineTo(-3, 9);
          ctx.lineTo(-5, 13);
          ctx.stroke();

          ctx.fillStyle = '#a3e635';
          ctx.strokeStyle = '#3b0764';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(-12, -4, 3.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(11, 2, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.rotate(item.rot * 0.75);
          ctx.scale(1.38, 1.38);
          if (st.rhythmMode) {
            ctx.shadowColor = 'rgba(217, 70, 239, 0.85)';
            ctx.shadowBlur = 10;
          }
          ctx.fillStyle = '#4c1d95';
          ctx.strokeStyle = st.rhythmMode ? '#e879f9' : '#a855f7';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, 20, 0.35, Math.PI * 2 - 0.35);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = '#bef264';
          ctx.lineWidth = 2.1;
          ctx.beginPath();
          ctx.moveTo(-2, -1);
          ctx.lineTo(-10, -10);
          ctx.lineTo(-14, -7);
          ctx.moveTo(-2, 2);
          ctx.lineTo(-6, 12);
          ctx.lineTo(-11, 15);
          ctx.moveTo(2, -3);
          ctx.lineTo(9, -12);
          ctx.stroke();

          ctx.fillStyle = '#9333ea';
          ctx.beginPath();
          ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Dibujar personaje Mini Milo J (sin deformación ni estiramiento)
      const p = st.player;
      const blinkSkip = st.invulnTimer > 0 && Math.floor(st.invulnTimer * 16) % 2 === 0;
      if (!blinkSkip) {
        // Sombra en el suelo
        ctx.fillStyle = st.rhythmMode ? 'rgba(0, 0, 0, 0.42)' : 'rgba(15, 23, 42, 0.16)';
        ctx.beginPath();
        ctx.ellipse(p.x, H - 24, 28, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        const sprite = this._getSpriteInfo();
        const hopMax = st.rhythmMode ? 4 : 8;
        const bounceOffset = Math.sin(p.bounce * Math.PI) * hopMax;
        const spriteRatio = sprite.aspectRatio || (220 / 380);
        let drawH = st.rhythmMode ? 104 : p.h;
        let drawW = drawH * spriteRatio;
        if (drawW > 92) {
          drawW = 92;
          drawH = drawW / spriteRatio;
        }
        const anchorY = st.rhythmMode ? (H - 28 - drawH / 2) : (p.y + p.h / 2);

        ctx.save();
        ctx.translate(p.x, anchorY - bounceOffset);
        ctx.rotate(p.tilt);

        if (sprite.drawable) {
          if (sprite.isOpaqueRect) {
            // Nunca dibujar cuadrado blanco: recortar en círculo/óvalo manteniendo proporción real
            const rad = Math.min(drawW, drawH) * 0.48;
            ctx.beginPath();
            ctx.arc(0, 0, rad, 0, Math.PI * 2);
            ctx.clip();
          }
          ctx.drawImage(sprite.drawable, -drawW / 2, -drawH / 2, drawW, drawH);
        } else {
          ctx.fillStyle = '#facc15';
          ctx.beginPath();
          ctx.arc(0, 0, 26, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Partículas
      for (const pt of st.particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Textos flotantes (+10, +25, -1 vida)
      for (const pop of st.popups) {
        ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
        ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = st.rhythmMode ? '#0f172a' : '#ffffff';
        ctx.lineWidth = 4;
        ctx.strokeText(pop.text, pop.x, pop.y);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
      }
      ctx.globalAlpha = 1;

      if (st.invulnTimer > 0.72) {
        ctx.fillStyle = 'rgba(244, 63, 94, 0.2)';
        ctx.fillRect(0, 0, W, H);
      }

      if (st.missFlashTimer > 0) {
        const missAlpha = Math.min(0.45, (st.missFlashTimer / 0.28) * 0.45);
        ctx.fillStyle = `rgba(249, 115, 22, ${missAlpha.toFixed(3)})`;
        ctx.fillRect(0, H - 36, W, 36);
      }

      ctx.restore();
    }

    /* =================================================================
       MINIJUEGO 2: TRIVIA MILO J (DIFICULTAD + TEMPORIZADOR + 10 PREGUNTAS)
       ================================================================= */
    openTriviaGame() {
      this._stopCatchLoop();
      this._stopTriviaTimer();
      this._stopGameMusic();
      this._restoreMainPlayerAfterGame();
      this.screen = 'trivia';

      const sprite = this._getSpriteInfo();
      const diffs = Object.values(TRIVIA_DIFFICULTIES);

      this.stage.innerHTML = `
        <div class="arcade-game-shell trivia-shell">
          <div class="arcade-topbar">
            <button class="btn-arcade-back" id="btnTriviaBack">← Menú</button>
            <div class="arcade-topbar-title">🧠 Trivia Milo&nbsp;J</div>
            <div class="arcade-topbar-actions">
              <button class="btn-arcade-sfx" data-sfx-toggle></button>
            </div>
          </div>

          <div class="trivia-setup-card">
            <div class="trivia-setup-head">
              <div class="overlay-char-wrap ${sprite.isOpaqueRect ? 'is-circular-badge' : 'is-cutout'}">
                <img src="${sprite.src}" alt="Mini Milo J" class="arcade-milo-sprite" draggable="false" />
              </div>
              <div>
                <h3>Elige la dificultad</h3>
                <p>10 preguntas por partida · Cada nivel ajusta el tiempo límite y los puntos</p>
              </div>
            </div>

            <div class="trivia-diff-grid" role="radiogroup" aria-label="Dificultad de la Trivia">
              ${diffs.map(d => `
                <button
                  type="button"
                  class="trivia-diff-card ${this.selectedTriviaDifficulty === d.id ? 'is-selected' : ''}"
                  data-diff="${d.id}"
                  aria-pressed="${this.selectedTriviaDifficulty === d.id ? 'true' : 'false'}"
                >
                  <div class="diff-top-row">
                    <span class="diff-name">${d.emoji} ${d.label}</span>
                    <span class="diff-time-badge">⏱ ${d.seconds}s</span>
                  </div>
                  <p class="diff-desc">${d.desc}</p>
                </button>
              `).join('')}
            </div>

            <button class="btn-play-game" id="btnTriviaStart">▶ Empezar Trivia</button>
          </div>
        </div>
      `;

      this._updateSfxButtons();

      this.stage.querySelector('#btnTriviaBack')?.addEventListener('click', () => {
        if (window.soundFX?.playPop) window.soundFX.playPop(480);
        this.showMenu();
      });
      this.stage.querySelector('[data-sfx-toggle]')?.addEventListener('click', () => this._toggleSfxMute());

      this.stage.querySelectorAll('.trivia-diff-card').forEach(card => {
        card.addEventListener('click', () => {
          const diffId = card.getAttribute('data-diff');
          if (!TRIVIA_DIFFICULTIES[diffId]) return;
          this.selectedTriviaDifficulty = diffId;
          if (window.soundFX?.playPop) window.soundFX.playPop(580);
          this.stage.querySelectorAll('.trivia-diff-card').forEach(c => {
            const active = c.getAttribute('data-diff') === diffId;
            c.classList.toggle('is-selected', active);
            c.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
        });
      });

      this.stage.querySelector('#btnTriviaStart')?.addEventListener('click', () => {
        if (window.soundFX?.playPop) window.soundFX.playPop(680);
        this._startTriviaMatch();
      });
    }

    _startTriviaMatch() {
      this._stopTriviaTimer();
      const diff = TRIVIA_DIFFICULTIES[this.selectedTriviaDifficulty] || TRIVIA_DIFFICULTIES.medium;
      const bank = window.TRIVIA_DATA || [];
      const selected = shuffleArray(bank).slice(0, 10).map(q => {
        const indexedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correctIndex
        }));
        return {
          ...q,
          shuffledOptions: shuffleArray(indexedOptions)
        };
      });

      this.triviaState = {
        questions: selected,
        difficulty: diff,
        currentIdx: 0,
        score: 0,
        correctCount: 0,
        timedOutCount: 0,
        streak: 0,
        answered: false,
        timeLeft: diff.seconds,
        deadline: 0
      };

      this._renderTriviaQuestion();
    }

    _stopTriviaTimer() {
      if (this.triviaTimerId) {
        clearInterval(this.triviaTimerId);
        this.triviaTimerId = null;
      }
    }

    _pauseTriviaTimer() {
      const ts = this.triviaState;
      if (!ts || ts.answered || !this.triviaTimerId) return;
      ts.timeLeft = Math.max(0, (ts.deadline - Date.now()) / 1000);
      this._stopTriviaTimer();
    }

    _resumeTriviaTimer() {
      const ts = this.triviaState;
      if (!ts || ts.answered || this.triviaTimerId || ts.timeLeft <= 0) return;
      this._startTriviaTimer();
    }

    _startTriviaTimer() {
      this._stopTriviaTimer();
      const ts = this.triviaState;
      if (!ts || ts.answered) return;

      ts.deadline = Date.now() + ts.timeLeft * 1000;
      this._updateTriviaTimerUI();

      this.triviaTimerId = setInterval(() => {
        if (!this.triviaState || this.triviaState.answered) {
          this._stopTriviaTimer();
          return;
        }
        ts.timeLeft = Math.max(0, (ts.deadline - Date.now()) / 1000);
        this._updateTriviaTimerUI();
        if (ts.timeLeft <= 0) {
          this._handleTriviaTimeout();
        }
      }, 100);
    }

    _updateTriviaTimerUI() {
      const ts = this.triviaState;
      if (!ts) return;
      const maxSec = ts.difficulty.seconds;
      const ratio = maxSec > 0 ? Math.max(0, Math.min(1, ts.timeLeft / maxSec)) : 0;
      const secsShown = Math.max(0, Math.ceil(ts.timeLeft));

      const pill = this.stage.querySelector('#triviaTimerPill');
      const valEl = this.stage.querySelector('#triviaTimerVal');
      const fillEl = this.stage.querySelector('#triviaTimerFill');

      if (valEl) valEl.textContent = `${secsShown}s`;
      if (fillEl) fillEl.style.width = `${(ratio * 100).toFixed(1)}%`;

      const isDanger = ts.timeLeft <= 3.2;
      const isWarning = !isDanger && ratio <= 0.45;
      if (pill) {
        pill.classList.toggle('is-warning', isWarning);
        pill.classList.toggle('is-danger', isDanger);
      }
      if (fillEl) {
        fillEl.classList.toggle('is-warning', isWarning);
        fillEl.classList.toggle('is-danger', isDanger);
      }
    }

    _renderTriviaQuestion() {
      const ts = this.triviaState;
      if (!ts || !ts.questions.length) {
        this.stage.innerHTML = `<div class="empty-state"><h3>No hay preguntas disponibles</h3></div>`;
        return;
      }

      ts.timeLeft = ts.difficulty.seconds;
      const q = ts.questions[ts.currentIdx];
      const total = ts.questions.length;
      const pct = ((ts.currentIdx + (ts.answered ? 1 : 0)) / total) * 100;
      const sprite = this._getSpriteInfo();
      const letters = ['A', 'B', 'C', 'D'];
      const diff = ts.difficulty;

      this.stage.innerHTML = `
        <div class="arcade-game-shell trivia-shell">
          <div class="arcade-topbar">
            <button class="btn-arcade-back" id="btnTriviaBack">← Menú</button>
            <div class="arcade-topbar-title">🧠 Trivia Milo&nbsp;J</div>
            <div class="arcade-topbar-actions">
              <button class="btn-arcade-sfx" data-sfx-toggle></button>
            </div>
          </div>

          <div class="trivia-progress-row">
            <span>Pregunta <strong>${ts.currentIdx + 1}</strong> de <strong>${total}</strong> · <span class="trivia-diff-pill diff-${diff.id}">${diff.emoji} ${diff.label}</span></span>
            <span>Puntaje: <strong id="triviaScoreVal">${ts.score} pts</strong> · Aciertos: <strong>${ts.correctCount}</strong>${ts.streak >= 2 ? ` · 🔥 Racha ${ts.streak}` : ''}</span>
          </div>
          <div class="trivia-progress-bar">
            <div class="trivia-progress-fill" style="width:${pct}%"></div>
          </div>

          <div class="trivia-timer-row">
            <span class="trivia-timer-pill" id="triviaTimerPill">⏱ <strong id="triviaTimerVal">${diff.seconds}s</strong></span>
            <div class="trivia-timer-bar">
              <div class="trivia-timer-fill" id="triviaTimerFill" style="width:100%"></div>
            </div>
          </div>

          <div class="trivia-card">
            <div class="trivia-card-top">
              <span class="trivia-cat-badge">${q.category}</span>
              <div class="trivia-mini-mascot ${sprite.isOpaqueRect ? 'is-circular-badge' : 'is-cutout'}" id="triviaMascotReaction">
                <img src="${sprite.src}" alt="Mini Milo J" class="arcade-milo-sprite" draggable="false" />
              </div>
            </div>

            <h3 class="trivia-question-text">${q.question}</h3>

            <div class="trivia-options" id="triviaOptions">
              ${q.shuffledOptions.map((opt, idx) => `
                <button class="trivia-option-btn" data-opt-idx="${idx}">
                  <span class="opt-letter">${letters[idx]}</span>
                  <span class="opt-text">${opt.text}</span>
                </button>
              `).join('')}
            </div>

            <div class="trivia-feedback" id="triviaFeedback" style="display:none;"></div>

            <div class="trivia-next-wrap" id="triviaNextWrap" style="display:none;">
              <button class="btn-play-game" id="btnTriviaNext">
                ${ts.currentIdx + 1 >= total ? 'Ver resultados 🏆' : 'Siguiente pregunta →'}
              </button>
            </div>
          </div>
        </div>
      `;

      this._updateSfxButtons();

      this.stage.querySelector('#btnTriviaBack')?.addEventListener('click', () => {
        this._stopTriviaTimer();
        if (window.soundFX?.playPop) window.soundFX.playPop(480);
        this.showMenu();
      });
      this.stage.querySelector('[data-sfx-toggle]')?.addEventListener('click', () => this._toggleSfxMute());

      this.stage.querySelectorAll('.trivia-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (ts.answered) return;
          const idx = parseInt(btn.getAttribute('data-opt-idx'), 10);
          this._handleTriviaAnswer(idx);
        });
      });

      this.stage.querySelector('#btnTriviaNext')?.addEventListener('click', () => {
        if (window.soundFX?.playPop) window.soundFX.playPop(600);
        if (ts.currentIdx + 1 >= ts.questions.length) {
          this._finishTriviaMatch();
        } else {
          ts.currentIdx += 1;
          ts.answered = false;
          this._renderTriviaQuestion();
        }
      });

      this._startTriviaTimer();
    }

    _handleTriviaAnswer(chosenIdx) {
      const ts = this.triviaState;
      if (!ts || ts.answered) return;
      this._stopTriviaTimer();
      const q = ts.questions[ts.currentIdx];
      const diff = ts.difficulty;
      ts.answered = true;

      const chosen = q.shuffledOptions[chosenIdx];
      const isCorrect = !!chosen?.isCorrect;

      let gained = 0;
      let penalty = 0;
      if (isCorrect) {
        ts.streak += 1;
        ts.correctCount += 1;
        gained = diff.points + (ts.streak >= 2 ? diff.streakBonus : 0);
        ts.score += gained;
        if (window.soundFX?.playCorrect) window.soundFX.playCorrect();
      } else {
        ts.streak = 0;
        if (diff.penalty > 0) {
          penalty = Math.min(ts.score, diff.penalty);
          ts.score = Math.max(0, ts.score - diff.penalty);
        }
        if (window.soundFX?.playWrong) window.soundFX.playWrong();
      }

      const buttons = this.stage.querySelectorAll('.trivia-option-btn');
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        const opt = q.shuffledOptions[idx];
        if (opt.isCorrect) {
          btn.classList.add('is-correct');
        } else if (idx === chosenIdx && !opt.isCorrect) {
          btn.classList.add('is-wrong');
        } else {
          btn.classList.add('is-dimmed');
        }
      });

      const mascot = this.stage.querySelector('#triviaMascotReaction');
      if (mascot) {
        mascot.classList.add(isCorrect ? 'react-happy' : 'react-sad');
      }

      const scoreEl = this.stage.querySelector('#triviaScoreVal');
      if (scoreEl) scoreEl.textContent = `${ts.score} pts`;

      const fb = this.stage.querySelector('#triviaFeedback');
      if (fb) {
        fb.style.display = 'block';
        fb.className = `trivia-feedback ${isCorrect ? 'fb-correct' : 'fb-wrong'}`;
        const wrongMsg = penalty > 0 ? `❌ ¡Casi! -${penalty} pts (Modo Difícil)` : '❌ ¡Casi! Esa no era';
        fb.innerHTML = `
          <div class="fb-title">
            ${isCorrect
              ? `✅ ¡Correcto! +${gained} pts${ts.streak >= 2 ? ` (🔥 racha x${ts.streak})` : ''}`
              : wrongMsg}
          </div>
          <p class="fb-exp">${q.explanation}</p>
        `;
      }

      const nextWrap = this.stage.querySelector('#triviaNextWrap');
      if (nextWrap) nextWrap.style.display = 'flex';
    }

    _handleTriviaTimeout() {
      const ts = this.triviaState;
      if (!ts || ts.answered) return;
      this._stopTriviaTimer();
      const q = ts.questions[ts.currentIdx];
      const diff = ts.difficulty;
      ts.answered = true;
      ts.streak = 0;
      ts.timedOutCount += 1;

      let penalty = 0;
      if (diff.penalty > 0) {
        penalty = Math.min(ts.score, diff.penalty);
        ts.score = Math.max(0, ts.score - diff.penalty);
      }

      if (window.soundFX?.playWrong) window.soundFX.playWrong();

      const buttons = this.stage.querySelectorAll('.trivia-option-btn');
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        const opt = q.shuffledOptions[idx];
        if (opt.isCorrect) {
          btn.classList.add('is-correct');
        } else {
          btn.classList.add('is-dimmed');
        }
      });

      const mascot = this.stage.querySelector('#triviaMascotReaction');
      if (mascot) mascot.classList.add('react-sad');

      const scoreEl = this.stage.querySelector('#triviaScoreVal');
      if (scoreEl) scoreEl.textContent = `${ts.score} pts`;

      const fb = this.stage.querySelector('#triviaFeedback');
      if (fb) {
        fb.style.display = 'block';
        fb.className = 'trivia-feedback fb-wrong';
        fb.innerHTML = `
          <div class="fb-title">
            ${penalty > 0
              ? `⏰ ¡Se acabó el tiempo! -${penalty} pts`
              : '⏰ ¡Se acabó el tiempo! +0 pts'}
          </div>
          <p class="fb-exp">${q.explanation}</p>
        `;
      }

      const nextWrap = this.stage.querySelector('#triviaNextWrap');
      if (nextWrap) nextWrap.style.display = 'flex';
    }

    _finishTriviaMatch() {
      this._stopTriviaTimer();
      const ts = this.triviaState;
      const total = ts.questions.length;
      const diff = ts.difficulty || TRIVIA_DIFFICULTIES.medium;
      const prevBestScore = this.progress.trivia.bestScore;
      const isNewRecord = ts.score > prevBestScore || ts.correctCount > this.progress.trivia.bestCorrect;

      this.progress.totalPoints += ts.score;
      this.progress.gamesPlayed += 1;
      this.progress.trivia.gamesPlayed += 1;
      this.progress.trivia.totalCorrect += ts.correctCount;
      if (ts.score > this.progress.trivia.bestScore) this.progress.trivia.bestScore = ts.score;
      if (ts.correctCount > this.progress.trivia.bestCorrect) this.progress.trivia.bestCorrect = ts.correctCount;
      saveProgress(this.progress);

      if (ts.correctCount >= 6 && window.soundFX?.playChime) window.soundFX.playChime();
      else if (window.soundFX?.playPop) window.soundFX.playPop(540);

      let rankTitle = '🎵 Calentando en el 1708';
      let rankDesc = '¡Escucha un poco más en la pestaña Canciones e inténtalo de nuevo!';
      if (ts.correctCount >= 9) {
        rankTitle = '👑 Leyenda Vitalicia de Morón';
        rankDesc = '¡Sabes absolutamente todo de 111, 166 y En Dormir Sin Madrid!';
      } else if (ts.correctCount >= 7) {
        rankTitle = '💿 Fan Oficial del 166';
        rankDesc = '¡Gran nivel! Te sabes casi todas las letras e historias.';
      } else if (ts.correctCount >= 4) {
        rankTitle = '🚌 Pasajero del Colectivo 166';
        rankDesc = '¡Vas por muy buen camino, sigue sumando puntos!';
      }

      const sprite = this._getSpriteInfo();
      this.stage.innerHTML = `
        <div class="arcade-game-shell">
          <div class="trivia-results-card">
            <div class="overlay-char-wrap ${sprite.isOpaqueRect ? 'is-circular-badge' : 'is-cutout'}">
              <img src="${sprite.src}" alt="Mini Milo J" class="arcade-milo-sprite" draggable="false" />
            </div>
            ${isNewRecord ? '<div class="new-record-pill">🏆 ¡NUEVO RÉCORD EN TRIVIA!</div>' : ''}
            <span class="trivia-diff-pill diff-${diff.id}">${diff.emoji} Dificultad ${diff.label}</span>
            <div class="results-rank">${rankTitle}</div>
            <h3>${ts.correctCount} de ${total} respuestas correctas</h3>

            <div class="trivia-trophy-badge" aria-label="Puntaje obtenido: ${ts.score} puntos">
              <div class="trophy-glow" aria-hidden="true"></div>
              <svg class="trophy-svg" viewBox="0 0 120 120" width="94" height="94" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="goldCupGrad" x1="20" y1="14" x2="100" y2="96" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#fef08a"/>
                    <stop offset="50%" stop-color="#facc15"/>
                    <stop offset="100%" stop-color="#d97706"/>
                  </linearGradient>
                </defs>
                <!-- Asas del trofeo -->
                <path d="M30 28 C14 28, 12 54, 28 58" stroke="#eab308" stroke-width="6" stroke-linecap="round"/>
                <path d="M90 28 C106 28, 108 54, 92 58" stroke="#eab308" stroke-width="6" stroke-linecap="round"/>
                <!-- Copa -->
                <path d="M30 20 H90 L84 58 C81 74, 70 82, 60 82 C50 82, 39 74, 36 58 Z"
                      fill="url(#goldCupGrad)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
                <!-- Brillo de copa -->
                <path d="M40 28 L43 56" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
                <!-- Tallo y base -->
                <rect x="52" y="82" width="16" height="14" fill="#eab308" stroke="#0f172a" stroke-width="3"/>
                <path d="M38 96 H82 L86 108 H34 Z" fill="#b45309" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
                <!-- Estrella central -->
                <polygon points="60,34 64,43 74,44 66,51 68,61 60,56 52,61 54,51 46,44 56,43"
                         fill="#ffffff" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
              </svg>
              <div class="trophy-score-pill">
                <strong>${ts.score}</strong>
                <span>PTS</span>
              </div>
            </div>

            <p class="results-desc">${rankDesc}</p>
            <div class="gameover-breakdown">
              <span class="breakdown-inline-icon">${TROPHY_ICON_SVG(16)} Total acumulado: <strong>${this.progress.totalPoints} pts</strong></span>
              <span>🏆 Mejor puntaje: <strong>${this.progress.trivia.bestScore} pts</strong></span>
              ${ts.timedOutCount > 0 ? `<span>⏰ Sin tiempo: <strong>${ts.timedOutCount}</strong></span>` : ''}
            </div>
            <div class="overlay-actions">
              <button class="btn-play-game" id="btnTriviaReplay">${REPLAY_ICON_SVG(18)}<span>Jugar otra Trivia</span></button>
              <button class="btn-secondary-arcade" id="btnTriviaToMenu">← Volver al Menú</button>
            </div>
          </div>
        </div>
      `;

      this.stage.querySelector('#btnTriviaReplay')?.addEventListener('click', () => this.openTriviaGame());
      this.stage.querySelector('#btnTriviaToMenu')?.addEventListener('click', () => this.showMenu());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('arcadeRoot');
    if (root) {
      window.miloArcade = new MiloArcadeController(root);
    }
  });
})();
