/**
 * ====================================================================
 * MILO J - REPRODUCTOR DE MÚSICA PERSISTENTE
 * ====================================================================
 * - Conexión robusta a YouTube Player API con audio audible real.
 * - Elemento invisible en DOM garantizado para que el navegador reproduzca audio.
 * - Modo barra fija inferior visible siempre tras seleccionar música (position: fixed bottom).
 * - Minimizar / expandir con flechita animada y ventana flotante arrastrable.
 * - Letras sincronizadas con brillo y tachado al expandir el reproductor.
 */

class MiloPlayer {
  constructor() {
    this.songs   = window.SONGS_DATA || [];
    this.index   = 0;
    this.playing = false;
    this.time    = 0;
    this.dur     = 166;
    this.vol     = 90;
    this.muted   = false;
    this._prevVol = 90;
    this.shuffle = false;
    this.repeat  = false;
    this.favs    = this._loadFavs();
    this.mode    = 'dock'; // 'dock' | 'expanded' | 'floating'
    this.flipped = false;
    this.hasStarted = false;

    this.audioEl    = new Audio();
    this.audioEl.preload = 'metadata';
    this.usingLocalAudio = false;

    this.ytPlayer   = null;
    this.ytReady    = false;
    this.ticker     = null;
    this.activeLyricIdx = -1;

    this._cacheDOM();
    this._initLocalAudio();
    this._initYT();
    this._bindAll();
    this._updateVolumeUI();
    this._initDraggable();

    // Preparar datos de la primera canción sin mostrar el reproductor hasta que el usuario elija una
    if (this.songs.length > 0) {
      this._loadTrack(0, false);
    }
  }

  _initLocalAudio() {
    this.audioEl.volume = this.vol / 100;
    this.audioEl.addEventListener('loadedmetadata', () => {
      if (this.usingLocalAudio && this.audioEl.duration) {
        this.dur = this.audioEl.duration;
        this._updateProgress();
      }
    });
    this.audioEl.addEventListener('timeupdate', () => {
      if (this.usingLocalAudio) {
        this.time = this.audioEl.currentTime || 0;
        this._updateProgress();
      }
    });
    this.audioEl.addEventListener('ended', () => {
      if (this.usingLocalAudio) this._onEnded();
    });
    this.audioEl.addEventListener('play', () => {
      if (this.usingLocalAudio) {
        this.playing = true;
        this._updatePlayUI(true);
        this._startTicker();
        if (window.miloMascot) window.miloMascot.setPlaying();
        document.dispatchEvent(new CustomEvent('miloPlayerPlay', { detail: { player: this, source: 'local' } }));
      }
    });
    this.audioEl.addEventListener('pause', () => {
      if (this.usingLocalAudio) {
        this.playing = false;
        this._updatePlayUI(false);
        this._stopTicker();
        if (window.miloMascot) window.miloMascot.setPaused();
        document.dispatchEvent(new CustomEvent('miloPlayerPause', { detail: { player: this, source: 'local' } }));
      }
    });
    this.audioEl.addEventListener('error', () => {
      if (this.usingLocalAudio && window.showToast) {
        window.showToast('No se encontró ese archivo MP3. Revisa que el nombre en assets/audio/ coincida con audioUrl en songs.js.', 'info');
      }
    });
  }

  /* ===== DOM cache ===== */
  _cacheDOM() {
    const $ = id => document.getElementById(id);

    // Dock
    this.dock         = $('playerDock');
    this.dockCover    = $('dockCover');
    this.dockCoverImg = $('dockCoverImg');
    this.dockTitle    = $('dockTitle');
    this.dockArtist   = $('dockArtist');
    this.dockPlayBtn  = $('dockPlayBtn');
    this.dockPrev     = $('dockPrevBtn');
    this.dockNext     = $('dockNextBtn');
    this.dockProgress = $('dockProgressFill');
    this.dockCurrent  = $('dockCurrent');
    this.dockTotal    = $('dockTotal');
    this.btnDockMute  = $('btnDockMute');
    this.dockVolFill  = $('dockVolumeFill');
    this.dockVolumeBar= $('dockVolumeBar');
    this.dockProgressBar = $('dockProgressBar');
    this.dockFavBtn   = $('dockFavBtn');
    this.btnDockFloat = $('btnDockToFloat');
    this.btnDockExpand= $('btnDockExpand');

    // Floating
    this.floating      = $('playerFloating');
    this.floatDisk     = $('floatDisk');
    this.floatDiskImg  = $('floatDiskImg');
    this.floatTitle    = $('floatTitle');
    this.floatAlbum    = $('floatAlbum');
    this.floatPlayBtn  = $('floatPlay');
    this.floatPrev     = $('floatPrev');
    this.floatNext     = $('floatNext');
    this.floatProgress = $('floatProgressFill');
    this.floatBar      = $('floatProgressBar');
    this.floatCurrent  = $('floatCurrent');
    this.floatTotal    = $('floatTotal');
    this.btnFloatDock  = $('btnFloatToDock');
    this.btnFloatExpand= $('btnFloatToExpand');

    // Expanded
    this.expanded      = $('playerExpanded');
    this.flipInner     = $('playerFlipInner');
    this.expandedDisk  = $('expandedDiskWrap');
    this.expandedImg   = $('expandedDiskImg');
    this.expandedTitle = $('expandedTitle');
    this.expandedSub   = $('expandedSub');
    this.expandedFav   = $('expandedFavBtn');
    this.expandedPlay  = $('expandedPlay');
    this.expandedPrev  = $('expandedPrev');
    this.expandedNext  = $('expandedNext');
    this.expandedShuf  = $('expandedShuffle');
    this.expandedRep   = $('expandedRepeat');
    this.expandedProgFill = $('expandedProgressFill');
    this.expandedProgBar  = $('expandedProgressBar');
    this.expandedCurrent  = $('expandedCurrent');
    this.expandedTotal    = $('expandedTotal');
    this.btnExpandedMute  = $('btnExpandedMute');
    this.expandedVolBar   = $('expandedVolumeBar');
    this.expandedVolFill  = $('expandedVolumeFill');
    this.btnExpandClose   = $('btnExpandedClose');
    this.btnExpandToFloat = $('btnExpandedToFloat');
    this.btnFlipToKaraoke = $('btnFlipToKaraoke');
    this.btnFlipBack      = $('btnFlipBack');

    // Karaoke lyrics in expanded card back
    this.karaokeTitle     = $('karaokeTitle');
    this.karaokeLyrics    = $('karaokeLyrics');
    this.karaokeProgBar   = $('karaokeProgressBar');
    this.karaokeProgFill  = $('karaokeProgressFill');
    this.karaokeCurrent   = $('karaokeCurrent');
    this.karaokeTotal     = $('karaokeTotal');
    this.karaokePrev      = $('karaokePrev');
    this.karaokePlay      = $('karaokePlay');
    this.karaokeNext      = $('karaokeNext');
  }

  /* ===== YouTube API ===== */
  _initYT() {
    // Si la API ya está en window
    if (window.YT && window.YT.Player) {
      this._createYTPlayer();
      return;
    }

    if (!document.getElementById('ytScript')) {
      const s = document.createElement('script');
      s.id  = 'ytScript';
      s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    }

    window.onYouTubeIframeAPIReady = () => {
      this._createYTPlayer();
    };
  }

  _createYTPlayer() {
    const firstSong = this.songs[this.index] || this.songs[0];
    const initialId = firstSong?.youtubeId || 'zH3vHk6Gf6Y';

    try {
      this.ytPlayer = new window.YT.Player('ytAudioHost', {
        height: '200',
        width: '200',
        videoId: initialId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin || 'http://localhost:3000'
        },
        events: {
          onReady: () => {
            this.ytReady = true;
            if (this.muted || this.vol === 0) {
              this.ytPlayer.mute();
              this.ytPlayer.setVolume(0);
            } else {
              this.ytPlayer.unMute();
              this.ytPlayer.setVolume(this.vol);
            }
            if (this.playing) {
              this.ytPlayer.playVideo();
            }
          },
          onStateChange: e => this._onYTState(e),
          onError: err => {
            console.warn('[MiloPlayer] YouTube Player error code:', err?.data);
            if (window.showToast && this.hasStarted) {
              window.showToast('YouTube bloqueó el audio embebido de este video. Agrega el MP3 en assets/audio/ para sonido 100% local.', 'info');
            }
            this._startTicker();
          }
        }
      });
    } catch(err) {
      console.warn('[MiloPlayer] Fallback de inicialización YouTube:', err);
    }
  }

  _onYTState(e) {
    // 1=PLAYING, 2=PAUSED, 0=ENDED, 3=BUFFERING
    if (e.data === 1) { // PLAYING
      this.playing = true;
      try {
        const d = this.ytPlayer.getDuration();
        if (d && d > 0) this.dur = d;
      } catch(err) {}
      this._updatePlayUI(true);
      this._startTicker();
      if (window.miloMascot) window.miloMascot.setPlaying();
      document.dispatchEvent(new CustomEvent('miloPlayerPlay', { detail: { player: this, source: 'youtube' } }));
    } else if (e.data === 2) { // PAUSED
      this.playing = false;
      this._updatePlayUI(false);
      this._stopTicker();
      if (window.miloMascot) window.miloMascot.setPaused();
      document.dispatchEvent(new CustomEvent('miloPlayerPause', { detail: { player: this, source: 'youtube' } }));
    } else if (e.data === 0) { // ENDED
      this._onEnded();
    }
  }

  /* ===== Cargar pista ===== */
  _loadTrack(index, autoPlay = true) {
    if (index < 0 || index >= this.songs.length) return;
    this.index   = index;
    this.time    = 0;
    this.activeLyricIdx = -1;

    const song = this.songs[index];
    const dParts = (song.duration || '0:00').split(':');
    this.dur = parseInt(dParts[0], 10) * 60 + parseInt(dParts[1] || '0', 10);

    // Colores dinámicos
    this._applyColors(song);

    // Actualizar todos los elementos de la interfaz
    this._updateAllUI(song);

    // Solo mostrar el reproductor cuando el usuario realmente elige reproducir
    if (autoPlay) {
      this.hasStarted = true;
      if (this.dock) {
        this.dock.classList.remove('hidden-dock');
        this.dock.classList.add('visible');
      }
    }

    // Pausar motor anterior
    try { this.audioEl.pause(); } catch(e) {}

    // 1) Prioridad: Archivo local MP3 (song.audioUrl) si existe
    if (song.audioUrl) {
      this.usingLocalAudio = true;
      this.audioEl.src = song.audioUrl;
      this.audioEl.loop = this.repeat;
      if (autoPlay) {
        this.audioEl.play().catch(() => {
          if (window.showToast) {
            window.showToast('No se encontró el archivo MP3 local. Revisa la ruta en assets/audio/.', 'info');
          }
        });
      }
    } else {
      this.usingLocalAudio = false;
      // 2) YouTube IFrame API
      if (this.ytReady && this.ytPlayer && song.youtubeId) {
        try {
          if (autoPlay) {
            this.ytPlayer.loadVideoById(song.youtubeId);
            this.playing = true;
            this._updatePlayUI(true);
            this._startTicker();
          } else {
            this.ytPlayer.cueVideoById(song.youtubeId);
            this.playing = false;
            this._updatePlayUI(false);
          }
        } catch(e) {
          console.warn('Error al reproducir en YouTube:', e);
        }
      } else if (autoPlay) {
        this.playing = true;
        this._updatePlayUI(true);
        this._startTicker();
        if (window.location.protocol === 'file:' && window.showToast) {
          window.showToast('Estás abriendo como archivo local (file://). Inicia con "npm start" o usa MP3 locales para escuchar audio.', 'info');
        }
      }
    }

    // Preparar letras para el visor 3D después de configurar audioUrl/usingLocalAudio
    this._renderKaraoke(song);

    // Notificar cambio de pista a app.js
    document.dispatchEvent(new CustomEvent('trackChanged', { detail: { index, song } }));
    if (autoPlay) {
      document.dispatchEvent(new CustomEvent('miloPlayerPlay', { detail: { player: this, source: 'loadTrack' } }));
    }
  }

  _updateAllUI(song) {
    const title  = song.title   || '—';
    const album  = song.album   || 'Milo J';
    const artist = `${album} · ${song.producer || 'Milo J'}`;
    const dur    = song.duration || '0:00';
    const coverSrc = song.coverUrl || '';

    // Dock
    if (this.dockCoverImg) {
      this.dockCoverImg.style.display = 'block';
      this.dockCoverImg.src = coverSrc;
      this.dockCoverImg.alt = title;
      this.dockCoverImg.classList.toggle('cover-crop-spotify', !!song.coverCrop);
      this.dockCoverImg.onerror = () => {
        this.dockCoverImg.style.display = 'none';
      };
    }
    if (this.dockTitle)    this.dockTitle.textContent   = title;
    if (this.dockArtist)   this.dockArtist.textContent  = artist;
    if (this.dockTotal)    this.dockTotal.textContent   = dur;
    if (this.dockCurrent)  this.dockCurrent.textContent = '0:00';
    if (this.dockProgress) this.dockProgress.style.width = '0%';

    // Floating
    if (this.floatDiskImg) {
      this.floatDiskImg.style.display = 'block';
      this.floatDiskImg.src = coverSrc;
      this.floatDiskImg.alt = title;
      this.floatDiskImg.classList.toggle('cover-crop-spotify', !!song.coverCrop);
    }
    if (this.floatTitle)    this.floatTitle.textContent   = title;
    if (this.floatAlbum)    this.floatAlbum.textContent   = album;
    if (this.floatTotal)    this.floatTotal.textContent   = dur;
    if (this.floatCurrent)  this.floatCurrent.textContent = '0:00';
    if (this.floatProgress) this.floatProgress.style.width = '0%';

    // Expanded
    if (this.expandedImg) {
      this.expandedImg.style.display = 'block';
      this.expandedImg.src = coverSrc;
      this.expandedImg.alt = title;
      this.expandedImg.classList.toggle('cover-crop-spotify', !!song.coverCrop);
    }
    if (this.expandedTitle) this.expandedTitle.textContent = title;
    if (this.expandedSub)   this.expandedSub.textContent   = `${album} · ${song.year || ''} (${song.genre || 'Música'})`;
    if (this.expandedTotal)  this.expandedTotal.textContent  = dur;
    if (this.expandedCurrent)this.expandedCurrent.textContent= '0:00';
    if (this.expandedProgFill) this.expandedProgFill.style.width = '0%';
    this._setRing(0);

    // Título de la letra 3D
    if (this.karaokeTitle) this.karaokeTitle.textContent = title;

    // Estado del botón favorito
    this._updateFavUI(song.id);

    // Estados de botones aleatorio y repetir
    if (this.expandedShuf) this.expandedShuf.classList.toggle('is-active', !!this.shuffle);
    if (this.expandedRep)  this.expandedRep.classList.toggle('is-active', !!this.repeat);
  }

  /* ===== Colores dinámicos desde la portada real ===== */
  _applyColors(song) {
    const p = song.palette || { accent: '#38bdf8', glow: 'rgba(56, 189, 248, 0.45)', ring: '#0284c7', bgSoft: '#1e293b' };
    const root = document.documentElement;
    root.style.setProperty('--dyn-accent', p.accent);
    root.style.setProperty('--dyn-glow',   p.glow);
    root.style.setProperty('--dyn-ring',   p.ring || p.accent);

    // Fallback RGB desde bgSoft o accent mientras carga la portada
    this._setCoverRGBFromHex(p.bgSoft || p.accent);
    if (song.coverUrl) {
      this._extractCoverColor(song.coverUrl);
    }
  }

  _setCoverRGBFromHex(hex) {
    if (!hex || !hex.startsWith('#')) return;
    const clean = hex.replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    if (isNaN(num)) return;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    document.documentElement.style.setProperty('--cover-r', r);
    document.documentElement.style.setProperty('--cover-g', g);
    document.documentElement.style.setProperty('--cover-b', b);
  }

  _extractCoverColor(src) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 16, 16);
        const data = ctx.getImageData(0, 0, 16, 16).data;
        let r = 0, g = 0, b = 0, count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (data[i + 3] < 128) continue;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count++;
        }
        if (count > 0) {
          let avgR = Math.round(r / count);
          let avgG = Math.round(g / count);
          let avgB = Math.round(b / count);
          document.documentElement.style.setProperty('--cover-r', avgR);
          document.documentElement.style.setProperty('--cover-g', avgG);
          document.documentElement.style.setProperty('--cover-b', avgB);
        }
      } catch (e) {}
    };
    img.src = src;
  }

  /* ===== Play / Pause ===== */
  togglePlay() {
    if (this.playing) this.pause();
    else this.play();
  }

  play() {
    this.playing = true;
    this.hasStarted = true;
    if (this.usingLocalAudio) {
      this.audioEl.play().catch(() => {});
    } else if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.playVideo();
      } catch(e) {
        console.warn(e);
      }
    }
    this._updatePlayUI(true);
    this._startTicker();
    if (window.miloMascot) window.miloMascot.setPlaying();
    document.dispatchEvent(new CustomEvent('miloPlayerPlay', { detail: { player: this, source: 'api' } }));
  }

  pause() {
    this.playing = false;
    if (this.usingLocalAudio) {
      this.audioEl.pause();
    } else if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.pauseVideo();
      } catch(e) {}
    }
    this._updatePlayUI(false);
    this._stopTicker();
    if (window.miloMascot) window.miloMascot.setPaused();
    document.dispatchEvent(new CustomEvent('miloPlayerPause', { detail: { player: this, source: 'api' } }));
  }

  next() {
    let ni = this.index + 1;
    if (this.shuffle && this.songs.length > 1) {
      do {
        ni = Math.floor(Math.random() * this.songs.length);
      } while (ni === this.index);
    } else if (ni >= this.songs.length) {
      ni = 0;
    }
    this._loadTrack(ni, true);
  }

  prev() {
    const t = (this.ytReady && this.ytPlayer) ? (this.ytPlayer.getCurrentTime() || 0) : this.time;
    if (t > 4) { this.seekTo(0); return; }
    let pi = this.index - 1;
    if (pi < 0) pi = this.songs.length - 1;
    this._loadTrack(pi, true);
  }

  seekTo(seconds) {
    if (this.usingLocalAudio) {
      this.audioEl.currentTime = seconds;
    } else if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.seekTo(seconds, true);
      } catch(e) {}
    }
    this.time = seconds;
    this._updateProgress();
  }

  toggleMute() {
    if (this.muted || this.vol === 0) {
      const restoreVol = this._prevVol > 0 ? this._prevVol : 90;
      this.muted = false;
      this.setVolume(restoreVol, true);
    } else {
      this._prevVol = this.vol > 0 ? this.vol : 90;
      this.muted = true;
      this.setVolume(0, true);
    }
    if (window.soundFX?.playPop) window.soundFX.playPop(this.muted ? 360 : 620);
  }

  setVolume(pct, fromMuteToggle = false) {
    const clamped = Math.max(0, Math.min(100, pct));
    if (!fromMuteToggle) {
      if (clamped > 0) {
        this.muted = false;
        this._prevVol = clamped;
      } else {
        this.muted = true;
      }
    }
    this.vol = clamped;
    this.audioEl.volume = this.vol / 100;
    this.audioEl.muted = this.muted || this.vol === 0;
    if (this.ytReady && this.ytPlayer) {
      try {
        if (this.muted || this.vol === 0) {
          this.ytPlayer.mute();
          this.ytPlayer.setVolume(0);
        } else {
          this.ytPlayer.unMute();
          this.ytPlayer.setVolume(this.vol);
        }
      } catch(e) {}
    }
    if (this.dockVolFill) this.dockVolFill.style.width = this.vol + '%';
    if (this.expandedVolFill) this.expandedVolFill.style.width = this.vol + '%';
    this._updateVolumeUI();
  }

  _getVolumeIconSVG(vol, isMuted) {
    if (isMuted || vol === 0) {
      return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;
    }
    if (vol <= 50) {
      return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
    }
    return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  }

  _updateVolumeUI() {
    const isMuted = this.muted || this.vol === 0;
    const svg = this._getVolumeIconSVG(this.vol, isMuted);
    if (this.btnDockMute) {
      this.btnDockMute.innerHTML = svg;
      this.btnDockMute.classList.toggle('is-muted', isMuted);
      this.btnDockMute.setAttribute('aria-pressed', String(isMuted));
      this.btnDockMute.title = isMuted ? 'Activar volumen' : 'Silenciar volumen';
    }
    if (this.btnExpandedMute) {
      this.btnExpandedMute.innerHTML = svg;
      this.btnExpandedMute.classList.toggle('is-muted', isMuted);
      this.btnExpandedMute.setAttribute('aria-pressed', String(isMuted));
      this.btnExpandedMute.title = isMuted ? 'Activar volumen' : 'Silenciar volumen';
    }
  }

  _onEnded() {
    if (this.repeat) {
      this.seekTo(0);
      this.play();
    } else {
      this.next();
    }
  }

  /* ===== Ticker de progreso ===== */
  _startTicker() {
    this._stopTicker();
    this.ticker = setInterval(() => {
      if (this.usingLocalAudio) {
        this.time = this.audioEl.currentTime || 0;
        if (this.audioEl.duration) this.dur = this.audioEl.duration;
      } else if (this.ytReady && this.ytPlayer) {
        try {
          const cur = this.ytPlayer.getCurrentTime();
          const d   = this.ytPlayer.getDuration();
          if (cur !== undefined && !isNaN(cur)) this.time = cur;
          if (d && !isNaN(d) && d > 0) this.dur = d;
        } catch(e) {}
      } else if (this.playing) {
        this.time += 0.4;
        if (this.time >= this.dur) this._onEnded();
      }
      this._updateProgress();
    }, 120);
  }

  _stopTicker() {
    if (this.ticker) {
      clearInterval(this.ticker);
      this.ticker = null;
    }
  }

  _updateProgress() {
    const pct = this.dur > 0 ? (this.time / this.dur) * 100 : 0;
    const cur = this._fmtTime(this.time);
    const tot = this._fmtTime(this.dur);

    // Dock
    if (this.dockProgress) this.dockProgress.style.width = pct + '%';
    if (this.dockCurrent)  this.dockCurrent.textContent  = cur;
    if (this.dockTotal)    this.dockTotal.textContent    = tot;

    // Float
    if (this.floatProgress) this.floatProgress.style.width = pct + '%';
    if (this.floatCurrent)  this.floatCurrent.textContent  = cur;
    if (this.floatTotal)    this.floatTotal.textContent    = tot;

    // Expanded
    if (this.expandedProgFill) this.expandedProgFill.style.width = pct + '%';
    if (this.expandedCurrent)  this.expandedCurrent.textContent  = cur;
    if (this.expandedTotal)    this.expandedTotal.textContent    = tot;

    // Karaoke back progress bar
    if (this.karaokeProgFill)  this.karaokeProgFill.style.width  = pct + '%';
    if (this.karaokeCurrent)   this.karaokeCurrent.textContent   = cur;
    if (this.karaokeTotal)     this.karaokeTotal.textContent     = tot;

    // Sincronizar letra activa en tarjeta 3D
    this._syncKaraoke(this.time);
  }

  _setRing(progress) {
    if (!this.progressRing) return;
    const circumference = 615.75; // 2 * PI * 98
    this.progressRing.style.strokeDashoffset = circumference * (1 - progress);
  }

  _fmtTime(s) {
    s = Math.floor(s || 0);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  /* ===== UI states ===== */
  _updatePlayUI(isPlaying) {
    const playSvgSm = isPlaying
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
    const playSvg = isPlaying
      ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
      : '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>';

    if (this.dockPlayBtn)   this.dockPlayBtn.innerHTML  = playSvgSm;
    if (this.floatPlayBtn)  this.floatPlayBtn.innerHTML = playSvgSm;
    if (this.expandedPlay)  this.expandedPlay.innerHTML = playSvg;
    if (this.karaokePlay)   this.karaokePlay.innerHTML  = playSvgSm;

    if (this.floatDisk) {
      if (isPlaying) this.floatDisk.classList.add('spinning');
      else           this.floatDisk.classList.remove('spinning');
    }
  }

  /* ===== Letras sincronizadas (Karaoke 3D + Auto-LRC) ===== */
  _renderKaraoke(song) {
    if (!this.karaokeLyrics) return;
    const lyrics = song.timedLyrics || [];
    if (!lyrics.length) {
      this.karaokeLyrics.innerHTML = `<div class="lyric-line active">${song.lyrics || 'Letra de Milo J'}</div>`;
    } else {
      this.karaokeLyrics.innerHTML = lyrics.map((l, i) =>
        `<div class="lyric-line" data-idx="${i}" data-time="${l.time}">${l.text}</div>`
      ).join('');
      this.activeLyricIdx = -1;

      this.karaokeLyrics.querySelectorAll('.lyric-line').forEach(el => {
        el.addEventListener('click', () => {
          const t = parseFloat(el.getAttribute('data-time'));
          if (!isNaN(t)) this.seekTo(t);
        });
      });
    }

    // Buscar letra sincronizada real automáticamente (LRCLIB) la primera vez que se carga el tema
    if (!song._lrcFetched && !song.skipAutoLrc) {
      song._lrcFetched = true;
      this._fetchSyncedLyrics(song);
    }
  }

  _normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  async _fetchSyncedLyrics(song) {
    try {
      if (this.usingLocalAudio && (this.audioEl.readyState < 1 || !this.audioEl.duration || isNaN(this.audioEl.duration))) {
        await new Promise(resolve => {
          const done = () => resolve();
          this.audioEl.addEventListener('loadedmetadata', done, { once: true });
          setTimeout(done, 1500);
        });
      }

      const targetDur = Math.round(
        (this.usingLocalAudio && this.audioEl.duration && !isNaN(this.audioEl.duration))
          ? this.audioEl.duration
          : (this.dur || 0)
      );

      const rawTitle = (song.title || '').trim();
      const cleanTitle = rawTitle
        .replace(/Milo J:\s*/i, '')
        .replace(/Music Sessions,\s*Vol\.\s*/i, 'Bzrp Music Sessions ')
        .trim();

      const normTarget = this._normalizeText(cleanTitle);
      const compactTarget = normTarget.replace(/\s+/g, '');

      const urls = [
        ...(targetDur > 0 ? [`https://lrclib.net/api/get?artist_name=Milo+J&track_name=${encodeURIComponent(cleanTitle)}&duration=${targetDur}`] : []),
        `https://lrclib.net/api/get?artist_name=Milo+J&track_name=${encodeURIComponent(cleanTitle)}`,
        `https://lrclib.net/api/search?track_name=${encodeURIComponent(cleanTitle)}&artist_name=Milo+J`,
        `https://lrclib.net/api/search?q=${encodeURIComponent('Milo J ' + cleanTitle)}`
      ];

      // Para títulos con siglas como M.A.I, buscar también sin puntos ("MAI")
      if (cleanTitle.includes('.')) {
        const noDots = cleanTitle.replace(/\./g, '');
        if (targetDur > 0) {
          urls.unshift(`https://lrclib.net/api/get?artist_name=Milo+J&track_name=${encodeURIComponent(noDots)}&duration=${targetDur}`);
        }
        urls.push(`https://lrclib.net/api/get?artist_name=Milo+J&track_name=${encodeURIComponent(noDots)}`);
      }

      let candidates = [];
      for (const url of urls) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          if (Array.isArray(data)) {
            candidates = candidates.concat(data);
          } else if (data && data.syncedLyrics) {
            candidates.push(data);
          }
        } catch (err) {}
      }

      // Filtrar por artista (Milo J / Bizarrap) Y coincidencia exacta del título (evitar falsos positivos en títulos cortos como M.A.I)
      const validSynced = candidates.filter(item => {
        if (!item || !item.syncedLyrics) return false;
        const artist = this._normalizeText(item.artistName);
        const artistOk = artist.includes('milo') || artist.includes('bizarrap');
        if (!artistOk) return false;

        const normItem = this._normalizeText(item.trackName);
        const compactItem = normItem.replace(/\s+/g, '');
        if (compactItem === compactTarget || normItem === normTarget) return true;
        if (compactTarget.length >= 4 && compactItem.length >= 4) {
          return normItem.includes(normTarget) || normTarget.includes(normItem);
        }
        return false;
      });

      if (!validSynced.length) return;

      // Elegir la versión cuya duración coincida mejor con tu MP3 real
      validSynced.sort((a, b) => {
        const da = targetDur > 0 && a.duration ? Math.abs(a.duration - targetDur) : 999;
        const db = targetDur > 0 && b.duration ? Math.abs(b.duration - targetDur) : 999;
        return da - db;
      });

      const best = validSynced[0];
      if (targetDur > 0 && best.duration && Math.abs(best.duration - targetDur) > 20) {
        return;
      }

      const parsed = this._parseLRC(best.syncedLyrics);
      if (parsed.length > 0) {
        song.timedLyrics = parsed;
        if (this.songs[this.index]?.id === song.id) {
          this._renderKaraoke(song);
          this._syncKaraoke(this.time);
        }
      }
    } catch (e) {
      // Si no hay internet o falla la API, mantiene las letras locales sin error
    }
  }

  _parseLRC(lrcText) {
    const lines = lrcText.split(/\r?\n/);
    const result = [];
    const tagRegex = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;
    for (const rawLine of lines) {
      const text = rawLine.replace(tagRegex, '').trim();
      if (!text) continue;
      let match;
      tagRegex.lastIndex = 0;
      while ((match = tagRegex.exec(rawLine)) !== null) {
        const min = parseInt(match[1], 10);
        const sec = parseInt(match[2], 10);
        const msStr = (match[3] || '0').padEnd(3, '0').slice(0, 3);
        const time = min * 60 + sec + parseInt(msStr, 10) / 1000;
        result.push({ time, text });
      }
    }
    return result.sort((a, b) => a.time - b.time);
  }

  _syncKaraoke(currentTime) {
    if (!this.karaokeLyrics) return;
    const lines = this.karaokeLyrics.querySelectorAll('.lyric-line');
    if (!lines.length) return;

    const song = this.songs[this.index];
    const lyrics = song?.timedLyrics || [];
    if (!lyrics.length) return;

    const adjustedTime = Math.max(0, currentTime + (song._lyricOffset || 0));

    let activeIdx = -1;
    for (let i = lyrics.length - 1; i >= 0; i--) {
      if (adjustedTime >= lyrics[i].time) {
        activeIdx = i;
        break;
      }
    }

    if (activeIdx === this.activeLyricIdx) return;
    this.activeLyricIdx = activeIdx;

    lines.forEach((line, i) => {
      line.classList.remove('active', 'past');
      if (i === activeIdx) {
        line.classList.add('active');
        line.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else if (i < activeIdx) {
        line.classList.add('past');
      }
    });
  }

  /* ===== Modos del reproductor ===== */
  setMode(mode, showLyrics = false) {
    this.mode = mode;

    if (mode === 'dock') {
      if (this.dock)     this.dock.classList.remove('hidden-dock');
      if (this.floating) this.floating.classList.remove('active');
      if (this.expanded) this.expanded.classList.remove('active');
    } else if (mode === 'floating') {
      if (this.dock)     this.dock.classList.add('hidden-dock');
      if (this.floating) this.floating.classList.add('active');
      if (this.expanded) this.expanded.classList.remove('active');
    } else if (mode === 'expanded') {
      if (this.floating) this.floating.classList.remove('active');
      if (this.expanded) this.expanded.classList.add('active');
      this.flipCard(Boolean(showLyrics));
    }
  }

  flipCard(toBack) {
    this.flipped = toBack;
    if (this.flipInner) {
      if (toBack) this.flipInner.classList.add('flipped');
      else        this.flipInner.classList.remove('flipped');
    }
  }

  /* ===== Favoritos ===== */
  _loadFavs() {
    try { return new Set(JSON.parse(localStorage.getItem('milojFavs') || '[]')); }
    catch { return new Set(); }
  }
  _saveFavs() {
    try { localStorage.setItem('milojFavs', JSON.stringify([...this.favs])); }
    catch {}
  }
  toggleFav(songId) {
    if (!songId) return;
    if (this.favs.has(songId)) this.favs.delete(songId);
    else                       this.favs.add(songId);
    this._saveFavs();
    this._updateFavUI(songId);
    document.dispatchEvent(new CustomEvent('favoritesChanged', { detail: { songId } }));
  }
  _updateFavUI(songId) {
    const isFav = this.favs.has(songId);
    if (this.expandedFav) {
      this.expandedFav.textContent = isFav ? '❤️' : '♥';
      this.expandedFav.classList.toggle('active', isFav);
    }
    if (this.dockFavBtn) {
      this.dockFavBtn.classList.toggle('active', isFav);
      this.dockFavBtn.setAttribute('aria-pressed', String(isFav));
      this.dockFavBtn.title = isFav ? 'Quitar de Me Encantan' : 'Agregar a Me Encantan';
      this.dockFavBtn.innerHTML = isFav
        ? `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
        : `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
    }
  }

  /* ===== Click y arrastre en barras de progreso ===== */
  _bindProgressClick(barEl, callback) {
    if (!barEl) return;
    const seek = e => {
      const rect = barEl.getBoundingClientRect();
      const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      callback(pct * this.dur);
    };
    barEl.addEventListener('click', seek);
  }

  _bindVolumeClick(barEl) {
    if (!barEl) return;
    barEl.addEventListener('click', e => {
      const rect = barEl.getBoundingClientRect();
      const pct  = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      this.setVolume(Math.round(pct * 100));
    });
  }

  /* ===== Flotante libremente arrastrable ===== */
  _initDraggable() {
    const el = this.floating;
    if (!el) return;
    let sx=0, sy=0, ox=0, oy=0, isDragging=false;
    const header = el.querySelector('.float-drag-bar') || el;

    header.addEventListener('mousedown', e => {
      isDragging = true;
      sx = e.clientX; sy = e.clientY;
      const rect = el.getBoundingClientRect();
      ox = rect.left; oy = rect.top;
      el.style.transition = 'none';
      e.preventDefault();
    });
    document.addEventListener('mousemove', e => {
      if (!isDragging) return;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      el.style.left  = Math.max(10, Math.min(window.innerWidth - 240, ox + dx)) + 'px';
      el.style.top   = Math.max(10, Math.min(window.innerHeight - 300, oy + dy)) + 'px';
      el.style.right = 'auto';
    });
    document.addEventListener('mouseup', () => {
      isDragging = false;
      el.style.transition = '';
    });

    // Touch support para celulares/tablets
    header.addEventListener('touchstart', e => {
      const t = e.touches[0];
      isDragging = true;
      sx = t.clientX; sy = t.clientY;
      const rect = el.getBoundingClientRect();
      ox = rect.left; oy = rect.top;
    }, { passive: true });
    document.addEventListener('touchmove', e => {
      if (!isDragging) return;
      const t = e.touches[0];
      el.style.left  = (ox + t.clientX - sx) + 'px';
      el.style.top   = (oy + t.clientY - sy) + 'px';
      el.style.right = 'auto';
    }, { passive: true });
    document.addEventListener('touchend', () => { isDragging = false; });
  }

  /* ===== Enlace de todos los botones y controles ===== */
  _bindAll() {
    // Dock
    this.dockPlayBtn?.addEventListener('click',   () => this.togglePlay());
    this.dockPrev?.addEventListener('click',      () => this.prev());
    this.dockNext?.addEventListener('click',      () => this.next());
    this.btnDockMute?.addEventListener('click',   () => this.toggleMute());
    this.dockFavBtn?.addEventListener('click',    () => {
      const id = this.songs[this.index]?.id;
      this.toggleFav(id);
      if (id) {
        const isFav = this.favs.has(id);
        if (isFav && window.soundFX?.playChime) window.soundFX.playChime();
        else if (window.soundFX?.playPop) window.soundFX.playPop(480);
        if (window.showToast) {
          window.showToast(isFav ? '¡Añadida a Me Encantan! ❤️' : 'Quitada de Me Encantan', isFav ? 'success' : 'info');
        }
      }
    });
    const openLyricsFromDock = () => {
      if (!this.songs[this.index]) return;
      if (window.soundFX?.playFlip) window.soundFX.playFlip();
      this.setMode('expanded', true);
    };
    this.dockCover?.addEventListener('click', openLyricsFromDock);
    this.dockCover?.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLyricsFromDock();
      }
    });
    this.btnDockFloat?.addEventListener('click',  () => this.setMode('floating'));
    this.btnDockExpand?.addEventListener('click', () => this.setMode('expanded'));
    this._bindProgressClick(this.dockProgressBar, s => this.seekTo(s));
    this._bindVolumeClick(this.dockVolumeBar);

    // Floating
    this.floatPlayBtn?.addEventListener('click',   () => this.togglePlay());
    this.floatPrev?.addEventListener('click',      () => this.prev());
    this.floatNext?.addEventListener('click',      () => this.next());
    this.btnFloatDock?.addEventListener('click',   () => this.setMode('dock'));
    this.btnFloatExpand?.addEventListener('click', () => this.setMode('expanded'));
    this._bindProgressClick(this.floatBar, s => this.seekTo(s));

    // Expanded 3D
    this.expandedPlay?.addEventListener('click',    () => this.togglePlay());
    this.expandedPrev?.addEventListener('click',    () => this.prev());
    this.expandedNext?.addEventListener('click',    () => this.next());
    this.expandedShuf?.addEventListener('click',    () => {
      this.shuffle = !this.shuffle;
      this.expandedShuf.classList.toggle('is-active', this.shuffle);
      if (window.soundFX?.playPop) window.soundFX.playPop(this.shuffle ? 720 : 480);
      if (window.showToast) {
        window.showToast(this.shuffle ? '🔀 Modo aleatorio activado' : 'Modo aleatorio desactivado', this.shuffle ? 'success' : 'info');
      }
    });
    this.expandedRep?.addEventListener('click',     () => {
      this.repeat = !this.repeat;
      if (this.audioEl) this.audioEl.loop = this.repeat;
      this.expandedRep.classList.toggle('is-active', this.repeat);
      if (window.soundFX?.playPop) window.soundFX.playPop(this.repeat ? 720 : 480);
      if (window.showToast) {
        window.showToast(this.repeat ? '🔁 Repetir canción activado' : 'Repetir canción desactivado', this.repeat ? 'success' : 'info');
      }
    });
    this.expandedFav?.addEventListener('click',     () => {
      const id = this.songs[this.index]?.id;
      this.toggleFav(id);
      if (window.showToast && id) {
        const isFav = this.favs.has(id);
        window.showToast(isFav ? '¡Añadida a Me Encantan! ❤️' : 'Quitada de Me Encantan', isFav ? 'success' : 'info');
      }
    });
    this.btnExpandClose?.addEventListener('click',  () => this.setMode('dock'));
    this.btnExpandToFloat?.addEventListener('click',() => this.setMode('floating'));
    this.btnFlipToKaraoke?.addEventListener('click',() => this.flipCard(true));
    this.btnFlipBack?.addEventListener('click',     () => this.flipCard(false));
    this.expandedDisk?.addEventListener('click',    () => this.flipCard(!this.flipped));
    this.btnExpandedMute?.addEventListener('click', () => this.toggleMute());
    this._bindProgressClick(this.expandedProgBar, s => this.seekTo(s));
    this._bindVolumeClick(this.expandedVolBar);

    // Controles y barra de progreso en el reverso 3D (letras)
    this._bindProgressClick(this.karaokeProgBar, s => this.seekTo(s));
    this.karaokePrev?.addEventListener('click', () => this.prev());
    this.karaokePlay?.addEventListener('click', () => this.togglePlay());
    this.karaokeNext?.addEventListener('click', () => this.next());

    // Click fuera para cerrar expanded
    this.expanded?.addEventListener('click', e => {
      if (e.target === this.expanded) this.setMode('dock');
    });
  }

  /* ===== API pública ===== */
  loadSong(index, autoPlay = true) {
    this._loadTrack(index, autoPlay);
  }

  stopForIntro() {
    this.pause();
    this.time = 0;
    this.activeLyricIdx = -1;
    if (this.usingLocalAudio && this.audioEl) {
      try { this.audioEl.currentTime = 0; } catch (e) {}
    } else if (this.ytReady && this.ytPlayer) {
      try {
        this.ytPlayer.stopVideo();
      } catch (e) {}
    }
    this.hasStarted = false;
    this.setMode('dock');
    if (this.dock) {
      this.dock.classList.add('hidden-dock');
      this.dock.classList.remove('visible');
    }
    if (this.floating) this.floating.classList.remove('active');
    if (this.expanded) this.expanded.classList.remove('active');
    this._updateProgress();
    document.dispatchEvent(new CustomEvent('trackChanged', { detail: { index: this.index, song: this.getSong() } }));
  }

  getSong() { return this.songs[this.index]; }
  isActive(songId) { return this.songs[this.index]?.id === songId; }
}

window.MiloPlayer = MiloPlayer;
