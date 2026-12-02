/**
 * ====================================================================
 * MASCOTA ANIMADA "MINI MILO J" + CARGADOR DE SPRITE TRANSPARENTE
 * ====================================================================
 * - Usa la ilustración oficial de Mini Milo J (mini-milo-j.png con recorte
 *   automático de fondo blanco, o mini-milo-j.svg transparente de respaldo).
 * - Nunca se ve cuadrada: se muestra como silueta recortada o insignia circular.
 * - Estados: sleeping (zZz), dancing (bailando con notas), paused (globo de texto).
 */

(function initMiniMiloSprite() {
  const PNG_SRC = 'assets/images/mini-milo-j.png';
  const SVG_SRC = 'assets/images/mini-milo-j.svg';

  const state = {
    ready: false,
    src: SVG_SRC,
    drawable: null,
    aspectRatio: 220 / 380,
    isOpaqueRect: false,
    listeners: []
  };

  function notify() {
    state.ready = true;
    const list = state.listeners.splice(0);
    list.forEach(fn => {
      try { fn(state); } catch (e) {}
    });
  }

  function stripWhiteBackground(img) {
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    if (!w || !h) return null;

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);

    // Puede lanzar SecurityError si se abre directo en file://
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const total = w * h;
    const visited = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    const isBg = idx => {
      const o = idx * 4;
      const a = data[o + 3];
      if (a < 24) return true;
      return data[o] >= 236 && data[o + 1] >= 236 && data[o + 2] >= 236;
    };

    const seeds = [0, w - 1, (h - 1) * w, total - 1];
    for (const s of seeds) {
      if (!visited[s] && isBg(s)) {
        visited[s] = 1;
        queue[tail++] = s;
      }
    }

    while (head < tail) {
      const curr = queue[head++];
      data[curr * 4 + 3] = 0;
      const x = curr % w;
      const y = (curr - x) / w;

      if (x > 0) {
        const n = curr - 1;
        if (!visited[n] && isBg(n)) { visited[n] = 1; queue[tail++] = n; }
      }
      if (x < w - 1) {
        const n = curr + 1;
        if (!visited[n] && isBg(n)) { visited[n] = 1; queue[tail++] = n; }
      }
      if (y > 0) {
        const n = curr - w;
        if (!visited[n] && isBg(n)) { visited[n] = 1; queue[tail++] = n; }
      }
      if (y < h - 1) {
        const n = curr + w;
        if (!visited[n] && isBg(n)) { visited[n] = 1; queue[tail++] = n; }
      }
    }

    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const alpha = data[(y * w + x) * 4 + 3];
        if (alpha > 15) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);

    if (maxX < minX || maxY < minY) return canvas;

    const pad = 6;
    const cx = Math.max(0, minX - pad);
    const cy = Math.max(0, minY - pad);
    const cw = Math.min(w - cx, maxX - minX + 1 + pad * 2);
    const ch = Math.min(h - cy, maxY - minY + 1 + pad * 2);

    const out = document.createElement('canvas');
    out.width = cw;
    out.height = ch;
    out.getContext('2d').drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);
    return out;
  }

  function loadFallbackSvg() {
    const svgImg = new Image();
    svgImg.onload = () => {
      state.src = SVG_SRC;
      state.drawable = svgImg;
      state.aspectRatio = (svgImg.naturalWidth || 220) / (svgImg.naturalHeight || 380);
      state.isOpaqueRect = false;
      notify();
    };
    svgImg.onerror = () => {
      state.src = SVG_SRC;
      state.isOpaqueRect = false;
      notify();
    };
    svgImg.src = SVG_SRC;
  }

  const pngImg = new Image();
  pngImg.onload = () => {
    try {
      const processed = stripWhiteBackground(pngImg);
      if (processed) {
        state.drawable = processed;
        state.src = processed.toDataURL('image/png');
        state.aspectRatio = processed.width / processed.height;
        state.isOpaqueRect = false;
        notify();
        return;
      }
    } catch (e) {
      // Fallback cuando file:// bloquea getImageData
    }
    state.drawable = pngImg;
    state.src = PNG_SRC;
    state.aspectRatio = (pngImg.naturalWidth || 220) / (pngImg.naturalHeight || 380);
    state.isOpaqueRect = true;
    notify();
  };
  pngImg.onerror = loadFallbackSvg;
  pngImg.src = PNG_SRC;

  window.MiniMiloSprite = {
    getState() { return state; },
    onReady(cb) {
      if (state.ready) cb(state);
      else state.listeners.push(cb);
    }
  };
})();

class MiniMiloMascot {
  constructor(containers) {
    const list = Array.isArray(containers) ? containers : [containers];
    this.containers = list.filter(Boolean);
    this.state = 'sleeping';
    this.currentExpression = 'confused';
    this.speechTimeout = null;
    this.noteInterval = null;

    this.phrases = [
      { text: '¿Ey, qué pasó?', expression: 'confused', badge: '?' },
      { text: 'Oye noo...', expression: 'pleading', badge: '🥺' },
      { text: 'Eyy me la cortaste :(', expression: 'pouting', badge: '😤' }
    ];

    this.render();
    if (window.MiniMiloSprite) {
      window.MiniMiloSprite.onReady(() => this._refreshVisual());
    }
  }

  _buildAvatarHTML(stateName, expression = 'confused') {
    const sprite = window.MiniMiloSprite ? window.MiniMiloSprite.getState() : { src: 'assets/images/mini-milo-j.svg', isOpaqueRect: false };
    const badgeMap = { confused: '?', pleading: '🥺', pouting: '😤' };
    const stateClass =
      stateName === 'dancing'
        ? 'milo-dancing'
        : stateName === 'paused'
          ? 'milo-paused'
          : 'milo-sleeping';

    const circleClass = sprite.isOpaqueRect ? 'is-circular-badge' : 'is-cutout';

    let overlayHTML = '';
    if (stateName === 'sleeping') {
      overlayHTML = `
        <div class="milo-zzz-container" aria-hidden="true">
          <span class="milo-zzz-particle">z</span>
          <span class="milo-zzz-particle">Z</span>
          <span class="milo-zzz-particle">Z</span>
        </div>
      `;
    } else if (stateName === 'dancing') {
      overlayHTML = `<div class="milo-notes-container" aria-hidden="true"></div>`;
    } else if (stateName === 'paused') {
      overlayHTML = `<span class="milo-expression-badge" aria-hidden="true">${badgeMap[expression] || '?'}</span>`;
    }

    return `
      ${overlayHTML}
      <div class="milo-avatar-frame ${stateClass} ${circleClass}">
        <img
          src="${sprite.src}"
          alt="Mini Milo J"
          class="milo-avatar-img"
          draggable="false"
        />
      </div>
    `;
  }

  render() {
    this.containers.forEach(c => {
      c.innerHTML = `
        <div class="milo-speech-bubble">...</div>
        <div class="milo-avatar-holder">${this._buildAvatarHTML('sleeping')}</div>
      `;
      c.addEventListener('click', e => {
        e.stopPropagation();
        this.onMascotClick();
      });
    });
  }

  _refreshVisual() {
    const stateName = this.state === 'dancing' ? 'dancing' : this.state === 'paused' ? 'paused' : 'sleeping';
    this._updateAllContainers(this._buildAvatarHTML(stateName, this.currentExpression));
  }

  _updateAllContainers(html) {
    this.containers.forEach(c => {
      const holder = c.querySelector('.milo-avatar-holder');
      if (holder) holder.innerHTML = html;
    });
  }

  setPlaying() {
    this.state = 'dancing';
    this.hideSpeechBubble();
    this._updateAllContainers(this._buildAvatarHTML('dancing'));
    this.startNoteEmitter();
  }

  setPaused() {
    this.state = 'paused';
    this.stopNoteEmitter();
    const item = this.phrases[Math.floor(Math.random() * this.phrases.length)];
    this.currentExpression = item.expression;
    this._updateAllContainers(this._buildAvatarHTML('paused', item.expression));
    this.showSpeechBubble(item.text);
  }

  setStopped() {
    this.state = 'sleeping';
    this.stopNoteEmitter();
    this.hideSpeechBubble();
    this._updateAllContainers(this._buildAvatarHTML('sleeping'));
  }

  showSpeechBubble(text) {
    this.containers.forEach(c => {
      const b = c.querySelector('.milo-speech-bubble');
      if (b) {
        b.textContent = text;
        b.classList.add('show');
      }
    });
    if (this.speechTimeout) clearTimeout(this.speechTimeout);
    this.speechTimeout = setTimeout(() => this.hideSpeechBubble(), 4200);
  }

  hideSpeechBubble() {
    this.containers.forEach(c => {
      const b = c.querySelector('.milo-speech-bubble');
      if (b) b.classList.remove('show');
    });
  }

  startNoteEmitter() {
    this.stopNoteEmitter();
    const notes = ['♪', '♫', '♬', '♩'];
    this.noteInterval = setInterval(() => {
      if (this.state !== 'dancing') return;
      this.containers.forEach(c => {
        const wrap = c.querySelector('.milo-notes-container');
        if (!wrap) return;
        const note = document.createElement('span');
        note.className = 'milo-floating-note';
        note.textContent = notes[Math.floor(Math.random() * notes.length)];
        note.style.left = `${12 + Math.random() * 48}px`;
        note.style.color = Math.random() > 0.5 ? '#0284c7' : '#facc15';
        wrap.appendChild(note);
        setTimeout(() => note.remove(), 1400);
      });
    }, 650);
  }

  stopNoteEmitter() {
    if (this.noteInterval) {
      clearInterval(this.noteInterval);
      this.noteInterval = null;
    }
  }

  onMascotClick() {
    const easterEggs = [
      '¡Aguante el 166!',
      '¡De Morón pal mundo!',
      '¡Dale play!',
      '¡Milo J en la casa!'
    ];
    this.showSpeechBubble(easterEggs[Math.floor(Math.random() * easterEggs.length)]);
  }
}

if (typeof window !== 'undefined') {
  window.MiniMiloMascot = MiniMiloMascot;
}
