/**
 * ====================================================================
 * MILO J - CONTROLADOR PRINCIPAL DE LA APP (SPA)
 * ====================================================================
 * - Intro animado de bienvenida
 * - Navegación por 4 pestañas independientes (Canciones, Álbumes, Historias, Noticias)
 * - Catálogo de canciones con buscador, filtros y portadas con respaldo automático
 * - Integración con reproductor MiloPlayer (barra fija, flotante y expandido 3D)
 */

document.addEventListener('DOMContentLoaded', () => {
  const songs = window.SONGS_DATA || [];
  const news  = window.NEWS_DATA  || [];

  /* =====================================================================
     INTRO / PANTALLA DE BIENVENIDA
     ===================================================================== */
  const introScreen    = document.getElementById('introScreen');
  const appWrapper     = document.getElementById('appWrapper');
  const btnEnter       = document.getElementById('btnEnterSite');
  const btnScrollHint  = document.getElementById('btnScrollHintEnter');
  const introStars     = document.getElementById('introStars');
  const introParticles = document.getElementById('introParticles');

  if (introStars) {
    for (let i = 0; i < 60; i++) {
      const s = document.createElement('div');
      s.className = 'intro-star';
      s.style.cssText = `
        left: ${Math.random() * 100}%;
        top:  ${Math.random() * 100}%;
        width:  ${Math.random() * 3 + 1.5}px;
        height: ${Math.random() * 3 + 1.5}px;
        animation-duration: ${Math.random() * 3 + 1.5}s;
        animation-delay: ${Math.random() * 4}s;
      `;
      introStars.appendChild(s);
    }
  }

  const particleColors = ['#38bdf8', '#60a5fa', '#0284c7', '#7dd3fc', '#bae6fd', '#ffffff'];
  if (introParticles) {
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('div');
      p.className = 'intro-particle';
      const size = Math.random() * 55 + 20;
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        width:  ${size}px;
        height: ${size}px;
        background: ${particleColors[i % particleColors.length]};
        animation-duration: ${Math.random() * 10 + 8}s;
        animation-delay:    ${Math.random() * -8}s;
      `;
      introParticles.appendChild(p);
    }
  }

  let introExitTimer = null;
  let backToIntroTimer = null;
  let backToIntroFadeTimer = null;
  let isExitingToIntro = false;

  function isIntroActive() {
    return !!introScreen &&
      !isExitingToIntro &&
      introScreen.style.display !== 'none' &&
      !introScreen.classList.contains('hiding') &&
      !introScreen.classList.contains('hiding-slide');
  }

  function enterSite(mode = 'fade') {
    if (!introScreen || !appWrapper || !isIntroActive()) return;
    sessionStorage.setItem('milojIntroDone', '1');
    clearTimeout(introExitTimer);
    clearTimeout(backToIntroTimer);
    clearTimeout(backToIntroFadeTimer);
    document.body.classList.remove('exiting-to-intro');
    introScreen.classList.remove('intro-entering-from-door');
    introScreen.style.opacity = '';

    if (mode === 'slide') {
      introScreen.style.transition = '';
      void introScreen.offsetHeight;
      introScreen.style.transform = '';
      introScreen.classList.add('hiding-slide');

      appWrapper.classList.remove('slide-done');
      appWrapper.classList.add('visible', 'slide-entering');

      introExitTimer = setTimeout(() => {
        introScreen.style.display = 'none';
        introScreen.classList.remove('hiding-slide');
        appWrapper.classList.remove('slide-entering');
        appWrapper.classList.add('slide-done');
      }, 650);
    } else {
      introScreen.classList.add('hiding');
      introExitTimer = setTimeout(() => {
        introScreen.style.display = 'none';
        appWrapper.classList.add('visible');
      }, 650);
    }

    if (window.soundFX?.playChime) window.soundFX.playChime();
  }

  btnEnter?.addEventListener('click', () => enterSite('fade'));
  btnScrollHint?.addEventListener('click', () => enterSite('slide'));

  let wheelAccum = 0;
  let wheelResetTimer = null;
  introScreen?.addEventListener('wheel', e => {
    if (!isIntroActive()) return;
    if (e.deltaY > 0) {
      wheelAccum += e.deltaY;
      clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => { wheelAccum = 0; }, 240);
      if (wheelAccum >= 24) {
        wheelAccum = 0;
        enterSite('slide');
      }
    }
  }, { passive: true });

  let touchStartY = null;
  let touchDragging = false;
  introScreen?.addEventListener('touchstart', e => {
    if (!isIntroActive() || e.touches.length !== 1) {
      touchStartY = null;
      touchDragging = false;
      return;
    }
    touchStartY = e.touches[0].clientY;
    touchDragging = false;
  }, { passive: true });

  introScreen?.addEventListener('touchmove', e => {
    if (!isIntroActive() || touchStartY === null || e.touches.length !== 1) return;
    const dy = touchStartY - e.touches[0].clientY;
    if (dy > 8) {
      touchDragging = true;
      introScreen.style.transition = 'none';
      introScreen.style.transform = `translateY(${-dy}px)`;
    }
    if (dy > 45) {
      touchStartY = null;
      touchDragging = false;
      enterSite('slide');
    }
  }, { passive: true });

  function resetTouchDrag() {
    if (touchDragging && introScreen && isIntroActive()) {
      introScreen.style.transition = '';
      introScreen.style.transform = '';
    }
    touchStartY = null;
    touchDragging = false;
  }

  introScreen?.addEventListener('touchend', resetTouchDrag, { passive: true });
  introScreen?.addEventListener('touchcancel', resetTouchDrag, { passive: true });

  window.addEventListener('keydown', e => {
    if (!isIntroActive()) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      enterSite('slide');
    }
  });

  const btnExitDoor = document.getElementById('btnBackToIntro');

  function backToIntro(e) {
    if (e) e.preventDefault();
    if (!introScreen || !appWrapper || isExitingToIntro) return;
    isExitingToIntro = true;
    clearTimeout(introExitTimer);
    clearTimeout(backToIntroTimer);
    clearTimeout(backToIntroFadeTimer);
    sessionStorage.removeItem('milojIntroDone');

    // Cortar toda la música (reproductor principal + minijuego) al salir al inicio
    window.miloArcade?.stopAllForIntroExit?.(false);
    window.miloPlayer?.pause?.();

    // Animar apertura de la puerta EXIT
    if (btnExitDoor) {
      btnExitDoor.classList.remove('is-opening');
      void btnExitDoor.offsetWidth;
      btnExitDoor.classList.add('is-opening');
    }
    if (window.soundFX?.playFlip) window.soundFX.playFlip();
    else if (window.soundFX?.playPop) window.soundFX.playPop(460);

    // Desvanecer toda la interfaz mientras aparece suavemente la portada de inicio
    backToIntroFadeTimer = setTimeout(() => {
      introScreen.classList.remove('hiding', 'hiding-slide', 'intro-entering-from-door');
      introScreen.style.transition = '';
      introScreen.style.transform = '';
      introScreen.style.opacity = '0';
      introScreen.style.display = 'flex';
      void introScreen.offsetHeight;

      document.body.classList.add('exiting-to-intro');
      introScreen.classList.add('intro-entering-from-door');
    }, 260);

    backToIntroTimer = setTimeout(() => {
      appWrapper.classList.remove('visible', 'slide-entering', 'slide-done');
      document.body.classList.remove('exiting-to-intro');
      introScreen.classList.remove('intro-entering-from-door');
      introScreen.style.opacity = '';
      btnExitDoor?.classList.remove('is-opening');
      window.miloPlayer?.stopForIntro?.();
      window.miloArcade?.stopAllForIntroExit?.(true);
      window.scrollTo(0, 0);
      isExitingToIntro = false;
    }, 840);
  }

  btnExitDoor?.addEventListener('click', backToIntro);
  document.getElementById('btnBackToIntroLogo')?.addEventListener('click', backToIntro);

  if (sessionStorage.getItem('milojIntroDone') === '1') {
    if (introScreen) introScreen.style.display = 'none';
    if (appWrapper)  appWrapper.classList.add('visible');
  }

  /* =====================================================================
     TOAST NOTIFICATIONS
     ===================================================================== */
  const toastContainer = document.getElementById('toastContainer');

  function showToast(msg, type = 'success') {
    if (!toastContainer) return;
    const t = document.createElement('div');
    t.className = `toast toast-${type}`;
    t.innerHTML = `<span class="toast-icon">${type === 'success' ? '✓' : 'ℹ'}</span><span>${msg}</span>`;
    toastContainer.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => t.parentNode?.removeChild(t), 350);
    }, 3000);
  }
  window.showToast = showToast;

  /* =====================================================================
     NAVEGACIÓN POR PESTAÑAS
     ===================================================================== */
  const tabBtns  = document.querySelectorAll('.tab-btn');
  const tabViews = document.querySelectorAll('.spa-view');
  let   activeTab = 'canciones';

  function switchTab(name) {
    if (activeTab === name) return;
    activeTab = name;

    tabBtns.forEach(b  => b.classList.toggle('active',  b.getAttribute('data-tab') === name));
    tabViews.forEach(v => v.classList.toggle('active', v.id === `view-${name}`));

    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.soundFX?.playPop) window.soundFX.playPop(500);

    // Si el reproductor estaba en modo expandido y el usuario navega a otra sección, pasar a flotante
    if (window.miloPlayer && window.miloPlayer.mode === 'expanded') {
      window.miloPlayer.setMode('floating');
    }

    document.dispatchEvent(new CustomEvent('tabChanged', { detail: { tab: name } }));
  }

  tabBtns.forEach(b => b.addEventListener('click', () => switchTab(b.getAttribute('data-tab'))));

  /* =====================================================================
     CATÁLOGO DE CANCIONES
     ===================================================================== */
  const trackList    = document.getElementById('trackList');
  const catalogCount = document.getElementById('catalogCount');
  const songSearch   = document.getElementById('songSearch');
  const eraChips     = document.querySelectorAll('.era-chip');

  let searchQuery = '';
  let eraFilter   = 'all';

  function renderTrackList() {
    if (!trackList) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = songs.filter(song => {
      let eraOk = true;
      if (eraFilter !== 'all') {
        if (eraFilter === '166')          eraOk = song.album?.includes('166');
        else if (eraFilter === 'lavida')  eraOk = song.album?.toLowerCase().includes('vida');
        else if (eraFilter === '111')     eraOk = song.album?.includes('111');
        else if (eraFilter === 'madrid')  eraOk = song.album?.toLowerCase().includes('madrid') || song.tags?.includes('BZRP');
        else if (eraFilter === '511')     eraOk = song.album?.includes('511');
        else if (eraFilter === 'sencillos') eraOk = song.album?.toLowerCase().includes('sencillo');
        else if (eraFilter === 'inicios') eraOk = song.album?.toLowerCase().includes('inicios') || song.year <= 2022;
      }

      let searchOk = true;
      if (q) {
        searchOk = [song.title, song.album, song.producer, song.year?.toString(), song.lyrics, (song.tags || []).join(' ')]
          .some(f => f && f.toLowerCase().includes(q));
      }
      return eraOk && searchOk;
    });

    if (catalogCount) {
      catalogCount.innerHTML = `<strong>${filtered.length}</strong> tema${filtered.length !== 1 ? 's' : ''}`;
    }

    if (!filtered.length) {
      trackList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>Sin resultados</h3>
          <p>Prueba con otra búsqueda o resetea los filtros.</p>
        </div>`;
      return;
    }

    const activeSongId = window.miloPlayer?.getSong()?.id;

    trackList.innerHTML = filtered.map(song => {
      const isActive = song.id === activeSongId && window.miloPlayer?.hasStarted;
      const isFav    = window.miloPlayer?.favs?.has(song.id);
      const coverSrc = song.coverUrl || (song.youtubeId ? `https://i.ytimg.com/vi/${song.youtubeId}/hqdefault.jpg` : '');

      return `
        <div class="track-row ${isActive ? 'playing' : ''}" data-id="${song.id}" role="button" tabindex="0">
          <div class="track-cover">
            <div class="track-cover-fallback" style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:'Bebas Neue',sans-serif;font-size:0.82rem;line-height:1;letter-spacing:0.05em;">
              <span style="font-size:0.95rem;">💿</span>
              <span>${(song.album || 'MJ').slice(0, 4).toUpperCase()}</span>
            </div>
            ${coverSrc
              ? `<img src="${coverSrc}" alt="${song.title}" loading="lazy" class="${song.coverCrop ? 'cover-crop-spotify' : ''}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.onerror=null;this.style.display='none';" />`
              : ''
            }
            <div class="track-cover-play-overlay">▶</div>
          </div>

          <div class="track-info">
            <div class="track-title">${song.title}</div>
            <div class="track-meta">
              <span class="track-era-badge">${song.album}</span>
              <span>•</span>
              <span>${song.year}</span>
              ${song.producer ? `<span>• ${song.producer}</span>` : ''}
            </div>
          </div>

          <div class="track-right">
            <div class="track-equalizer" aria-hidden="true">
              <div class="eq-bar"></div>
              <div class="eq-bar"></div>
              <div class="eq-bar"></div>
              <div class="eq-bar"></div>
            </div>
            <span class="track-duration">${song.duration}</span>
            <button class="btn-track-fav ${isFav ? 'active' : ''}" data-fav="${song.id}" title="Favorito" aria-label="Marcar favorito">
              ${isFav ? '❤️' : '♥'}
            </button>
          </div>
        </div>`;
    }).join('');

    trackList.querySelectorAll('.track-row').forEach(row => {
      row.addEventListener('click', e => {
        if (e.target.closest('.btn-track-fav')) return;
        const songId = row.getAttribute('data-id');
        const idx    = songs.findIndex(s => s.id === songId);
        if (idx === -1 || !window.miloPlayer) return;

        if (window.soundFX?.playPop) window.soundFX.playPop(600);
        window.miloPlayer.loadSong(idx, true);
        window.miloPlayer.setMode('expanded');
        renderTrackList();
        showToast(`🎵 Reproduciendo "${songs[idx].title}"`, 'success');
      });

      row.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') row.click();
      });
    });

    trackList.querySelectorAll('.btn-track-fav').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const songId = btn.getAttribute('data-fav');
        if (!window.miloPlayer) return;
        window.miloPlayer.toggleFav(songId);
        const isFav = window.miloPlayer.favs.has(songId);
        btn.textContent = isFav ? '❤️' : '♥';
        btn.classList.toggle('active', isFav);
        if (isFav && window.soundFX?.playChime) window.soundFX.playChime();
        showToast(isFav ? '¡Añadida a favoritos! ♥' : 'Quitada de favoritos', isFav ? 'success' : 'info');
      });
    });
  }

  songSearch?.addEventListener('input', e => {
    searchQuery = e.target.value;
    renderTrackList();
  });

  eraChips.forEach(chip => {
    chip.addEventListener('click', () => {
      eraChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      eraFilter = chip.getAttribute('data-filter');
      if (window.soundFX?.playPop) window.soundFX.playPop(560);
      renderTrackList();
    });
  });

  document.getElementById('btnShuffle')?.addEventListener('click', () => {
    if (!window.miloPlayer) return;
    if (window.soundFX?.playPop) window.soundFX.playPop(800);
    window.miloPlayer.shuffle = true;
    document.getElementById('expandedShuffle')?.classList.add('is-active');
    window.miloPlayer.next();
    renderTrackList();
    showToast('🔀 Modo aleatorio activado', 'success');
  });

  document.addEventListener('trackChanged', () => {
    renderTrackList();
    renderEncantan();
  });
  document.addEventListener('favoritesChanged', () => {
    renderTrackList();
    renderEncantan();
  });

  /* =====================================================================
     ÁLBUMES — botones de reproducción
     ===================================================================== */
  document.querySelectorAll('.btn-play-album').forEach(btn => {
    btn.addEventListener('click', () => {
      const albumKey = btn.getAttribute('data-album');
      if (!albumKey) return;

      const idx = songs.findIndex(s => {
        if (albumKey === '166')     return s.album?.includes('166');
        if (albumKey === 'lavida')  return s.album?.toLowerCase().includes('vida');
        if (albumKey === '111')     return s.album?.includes('111');
        if (albumKey === 'madrid')  return s.album?.toLowerCase().includes('madrid') || s.tags?.includes('BZRP');
        if (albumKey === '511')     return s.album?.includes('511');
        if (albumKey === 'inicios') return s.album?.toLowerCase().includes('inicios') || s.year <= 2022;
        return false;
      });

      if (idx !== -1 && window.miloPlayer) {
        if (window.soundFX?.playPop) window.soundFX.playPop(650);
        switchTab('canciones');
        window.miloPlayer.loadSong(idx, true);
        window.miloPlayer.setMode('expanded');
        eraChips.forEach(c => c.classList.toggle('active', c.getAttribute('data-filter') === albumKey));
        eraFilter = albumKey;
        renderTrackList();
        showToast(`💿 Reproduciendo era ${albumKey.toUpperCase()}`, 'success');
      }
    });
  });

  /* =====================================================================
     HISTORIAS
     ===================================================================== */
  const storiesList = document.getElementById('storiesList');

  function renderStories() {
    if (!storiesList) return;
    storiesList.innerHTML = songs.map(song => {
      const coverSrc = song.coverUrl || (song.youtubeId ? `https://i.ytimg.com/vi/${song.youtubeId}/hqdefault.jpg` : '');
      return `
        <article class="story-card">
          <div class="story-card-header">
            <div class="story-card-cover">
              ${coverSrc
                ? `<img src="${coverSrc}" alt="${song.title}" loading="lazy" onerror="this.onerror=null;this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#0284c7,#38bdf8)'" />`
                : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#0284c7,#38bdf8);"></div>`
              }
            </div>
            <div>
              <div class="story-card-title">${song.title}</div>
              <div class="story-card-meta">${song.album} · Prod. ${song.producer || 'Milo J'}</div>
            </div>
          </div>
          <div class="story-card-body">
            <p>${song.story?.context || 'Historia en construcción...'}</p>
            ${song.featuredQuote ? `<div class="story-quote">${song.featuredQuote}</div>` : ''}
            ${song.story?.inspiration ? `<p><strong>💡 Inspiración:</strong> ${song.story.inspiration}</p>` : ''}
          </div>
          <button class="btn-story-play" data-play="${song.id}">
            🎵 Escuchar canción
          </button>
        </article>`;
    }).join('');

    storiesList.querySelectorAll('.btn-story-play').forEach(btn => {
      btn.addEventListener('click', () => {
        const songId = btn.getAttribute('data-play');
        const idx    = songs.findIndex(s => s.id === songId);
        if (idx !== -1 && window.miloPlayer) {
          window.miloPlayer.loadSong(idx, true);
          window.miloPlayer.setMode('expanded');
        }
      });
    });
  }

  /* =====================================================================
     NOTICIAS
     ===================================================================== */
  const newsList = document.getElementById('newsList');

  function renderNews() {
    if (!newsList) return;
    if (!news.length) {
      newsList.innerHTML = `<div class="empty-state"><div class="empty-icon">📰</div><h3>Sin noticias por ahora</h3><p>Vuelve pronto para las últimas novedades de Milo J.</p></div>`;
      return;
    }
    newsList.innerHTML = news.map(item => `
      <article class="news-card">
        <div class="news-card-top">
          <span class="news-category-tag">${item.category || 'Noticia'}</span>
          <span class="news-date">${item.date || ''}</span>
        </div>
        <div class="news-title">${item.title || ''}</div>
        <div class="news-summary">${item.summary || ''}</div>
        ${item.source ? `<div class="news-source">Fuente: ${item.source} ${item.readTime ? '· ' + item.readTime : ''}</div>` : ''}
      </article>`
    ).join('');
  }

  /* =====================================================================
     ME ENCANTAN (TOP 1 ORO, TOP 2 PLATA, TOP 3 BRONCE + FAVORITAS ROJAS)
     ===================================================================== */
  const encantanList = document.getElementById('encantanList');

  function renderEncantan() {
    if (!encantanList) return;
    const favIds = window.miloPlayer?.favs ? [...window.miloPlayer.favs] : [];
    const favSongs = favIds.map(id => songs.find(s => s.id === id)).filter(Boolean);

    if (!favSongs.length) {
      encantanList.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">❤️</div>
          <h3>Todavía no tienes canciones en Me Encantan</h3>
          <p>Toca el corazón ♥ en cualquier canción y aparecerá aquí en tu Top 1, Top 2, Top 3 y favoritas.</p>
        </div>`;
      return;
    }

    const activeSongId = window.miloPlayer?.getSong()?.id;
    const isActuallyPlaying = !!window.miloPlayer?.hasStarted;

    let html = '';
    favSongs.forEach((song, idx) => {
      const rank = idx + 1;
      const isPlayingThis = song.id === activeSongId && isActuallyPlaying;
      const coverSrc = song.coverUrl || '';

      let tierClass = 'encantan-liked';
      let medalHTML = '';
      if (rank === 1) {
        tierClass = 'encantan-top-1';
        medalHTML = `<div class="encantan-medal" title="Top 1"><span>🥇</span><span class="encantan-rank-label">TOP 1</span></div>`;
      } else if (rank === 2) {
        tierClass = 'encantan-top-2';
        medalHTML = `<div class="encantan-medal" title="Top 2"><span>🥈</span><span class="encantan-rank-label">TOP 2</span></div>`;
      } else if (rank === 3) {
        tierClass = 'encantan-top-3';
        medalHTML = `<div class="encantan-medal" title="Top 3"><span>🥉</span><span class="encantan-rank-label">TOP 3</span></div>`;
      }

      if (rank === 4) {
        html += `<div class="encantan-section-divider">❤️ Tus otras Me Encantan</div>`;
      }

      html += `
        <div class="encantan-card ${tierClass} ${isPlayingThis ? 'is-playing-encantan playing' : ''}" data-id="${song.id}" role="button" tabindex="0">
          ${medalHTML}
          <div class="track-cover">
            <div class="track-cover-fallback" style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:'Bebas Neue',sans-serif;font-size:0.82rem;line-height:1;">
              <span>💿</span><span>${(song.album || 'MJ').slice(0, 4).toUpperCase()}</span>
            </div>
            ${coverSrc
              ? `<img src="${coverSrc}" alt="${song.title}" loading="lazy" class="${song.coverCrop ? 'cover-crop-spotify' : ''}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.onerror=null;this.style.display='none';" />`
              : ''
            }
            <div class="track-cover-play-overlay">▶</div>
          </div>

          <div class="track-info">
            <div class="track-title">${song.title}</div>
            <div class="track-meta">
              <span class="track-era-badge">${song.album}</span>
              <span>•</span>
              <span>${song.year}</span>
            </div>
          </div>

          <div class="track-right">
            <div class="track-equalizer" aria-hidden="true">
              <div class="eq-bar"></div>
              <div class="eq-bar"></div>
              <div class="eq-bar"></div>
              <div class="eq-bar"></div>
            </div>
            <span class="track-duration">${song.duration}</span>
            <button class="btn-track-fav active" data-remove-fav="${song.id}" title="Quitar de Me Encantan" aria-label="Quitar de Me Encantan">❤️</button>
          </div>
        </div>
      `;
    });

    encantanList.innerHTML = html;

    encantanList.querySelectorAll('.encantan-card').forEach(card => {
      card.addEventListener('click', e => {
        if (e.target.closest('[data-remove-fav]')) return;
        const songId = card.getAttribute('data-id');
        const idx = songs.findIndex(s => s.id === songId);
        if (idx === -1 || !window.miloPlayer) return;
        if (window.soundFX?.playPop) window.soundFX.playPop(620);
        window.miloPlayer.loadSong(idx, true);
        window.miloPlayer.setMode('expanded');
        renderEncantan();
      });
    });

    encantanList.querySelectorAll('[data-remove-fav]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const songId = btn.getAttribute('data-remove-fav');
        if (!window.miloPlayer) return;
        window.miloPlayer.toggleFav(songId);
        showToast('Quitada de Me Encantan', 'info');
      });
    });
  }

  /* =====================================================================
     INICIALIZACIÓN
     ===================================================================== */
  if (window.MiloPlayer) {
    window.miloPlayer = new window.MiloPlayer();
  }

  if (window.MiniMiloMascot) {
    const mascotContainers = [
      document.getElementById('dockMascotWrap'),
      document.getElementById('floatMascotWrap'),
      document.getElementById('expandedMascotWrap')
    ];
    window.miloMascot = new window.MiniMiloMascot(mascotContainers);
  }

  renderTrackList();
  renderStories();
  renderNews();
  renderEncantan();
});
