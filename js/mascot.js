/**
 * ====================================================================
 * MASCOTA ANIMADA "MINI MILO J" (ESTILO CHIBI CON PILUSO Y CAMPERA AMARILLA)
 * ====================================================================
 * Basada en la ilustración chibi enviada por el usuario:
 * - Piluso blanco ("SALD"), flequillo negro, corte en la ceja
 * - Campera amarilla con cierre, shorts de jean celeste, medias blancas, zapatillas amarillas
 * Estados:
 * 1. Sin música / detenido: Acostado boca abajo durmiendo con respiración y "zZz"
 * 2. Reproduciendo: Se despierta y baila al ritmo con notas musicales
 * 3. En pausa: Se detiene y muestra globo de texto con frase aleatoria:
 *    - "¿Ey, qué pasó?" (Confusión)
 *    - "Oye noo..." (Pena tierna)
 *    - "Eyy me la cortaste :(" (Enojo tierno)
 */

class MiniMiloMascot {
  constructor(containers) {
    // Acepta un elemento o un array de elementos para sincronizar dock, flotante y expandido
    const list = Array.isArray(containers) ? containers : [containers];
    this.containers = list.filter(Boolean);
    this.state = 'sleeping';
    this.speechTimeout = null;
    this.noteInterval = null;

    this.phrases = [
      { text: '¿Ey, qué pasó?', expression: 'confused' },
      { text: 'Oye noo...', expression: 'pleading' },
      { text: 'Eyy me la cortaste :(', expression: 'pouting' }
    ];

    this.render();
  }

  getSVG(state, expression = 'confused') {
    if (state === 'sleeping') {
      return `
        <div class="milo-zzz-container">
          <span class="milo-zzz-particle">z</span>
          <span class="milo-zzz-particle">Z</span>
          <span class="milo-zzz-particle">Z</span>
        </div>
        <svg class="milo-sleeping" viewBox="0 0 96 72" width="76" height="58" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 4px 8px rgba(15,23,42,0.22));">
          <ellipse cx="48" cy="65" rx="38" ry="5" fill="rgba(15,23,42,0.16)"/>
          <!-- Cuerpo acostado con campera amarilla -->
          <path d="M18 46 C14 52, 16 62, 26 62 L76 62 C84 62, 86 52, 78 46 C68 42, 32 42, 18 46 Z" fill="#fde047" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Zapatillas amarillas atrás -->
          <ellipse cx="78" cy="59" rx="7" ry="4" fill="#facc15" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Cabeza apoyada -->
          <ellipse cx="34" cy="40" rx="20" ry="16" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Piluso blanco inclinado -->
          <path d="M12 36 C12 20, 24 14, 38 14 C50 14, 58 22, 56 34 C44 30, 24 30, 12 36 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <path d="M8 36 Q34 27 60 35" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Flequillo negro -->
          <path d="M18 35 Q24 40 30 35 Q36 40 42 35 Q46 39 50 35" fill="#0f172a"/>
          <!-- Ojos cerrados durmiendo -->
          <path d="M23 44 Q27 48 31 44" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M37 44 Q41 48 45 44" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Mejillas -->
          <ellipse cx="21" cy="48" rx="3" ry="1.8" fill="#fb7185" opacity="0.6"/>
          <ellipse cx="47" cy="48" rx="3" ry="1.8" fill="#fb7185" opacity="0.6"/>
        </svg>
      `;
    }

    if (state === 'dancing') {
      return `
        <div class="milo-notes-container"></div>
        <svg class="milo-dancing" viewBox="0 0 90 102" width="68" height="78" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 6px 12px rgba(56,189,248,0.35));">
          <!-- Zapatillas amarillas -->
          <ellipse cx="33" cy="94" rx="10" ry="4.5" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="57" cy="94" rx="10" ry="4.5" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
          <!-- Medias blancas -->
          <rect x="30" y="82" width="7" height="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="53" y="82" width="7" height="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Shorts celeste denim -->
          <path d="M27 68 L63 68 L66 83 L48 83 L45 76 L42 83 L24 83 Z" fill="#60a5fa" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <rect x="30" y="72" width="10" height="8" fill="#93c5fd" opacity="0.75"/>
          <!-- Campera amarilla con cierre -->
          <path d="M22 46 C22 42, 68 42, 68 46 L72 68 L18 68 Z" fill="#fde047" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="45" y1="45" x2="45" y2="68" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Brazos bailando -->
          <path d="M22 48 L10 38 L15 33 L25 43" fill="#fde047" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="11" cy="34" r="4" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M68 48 L80 38 L75 33 L65 43" fill="#fde047" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/>
          <circle cx="79" cy="34" r="4" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Cabeza -->
          <ellipse cx="45" cy="31" rx="19" ry="16" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Orejas -->
          <circle cx="25" cy="32" r="4" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="65" cy="32" r="4" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Flequillo -->
          <path d="M26 26 C28 19, 62 19, 64 26 Q58 30 52 26 Q45 30 38 26 Q32 30 26 26 Z" fill="#0f172a"/>
          <!-- Cejas con corte -->
          <path d="M31 28 L41 28" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M49 28 L54 28 M57 28 L60 28" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Ojos felices grandes -->
          <ellipse cx="37" cy="33" rx="5.5" ry="4.8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <ellipse cx="53" cy="33" rx="5.5" ry="4.8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="38" cy="33.5" r="2.8" fill="#0f172a"/>
          <circle cx="52" cy="33.5" r="2.8" fill="#0f172a"/>
          <!-- Sonrisa blanca -->
          <path d="M36 40 Q45 46 54 40 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Piluso blanco -->
          <path d="M23 23 C24 8, 66 8, 67 23 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <path d="M16 25 Q45 18 74 25 Q68 29 45 26 Q22 29 16 25 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <text x="53" y="21" font-family="sans-serif" font-size="4.5" font-weight="700" fill="#94a3b8">SALD</text>
        </svg>
      `;
    }

    // Estado PAUSED con 3 expresiones
    let eyesSVG = '';
    let mouthSVG = '';
    if (expression === 'confused') {
      eyesSVG = `
        <ellipse cx="37" cy="33" rx="5" ry="4.5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
        <ellipse cx="53" cy="33" rx="5" ry="4.5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="39" cy="32" r="2.3" fill="#0f172a"/>
        <circle cx="55" cy="32" r="2.3" fill="#0f172a"/>
        <text x="68" y="16" font-size="13" font-weight="900" fill="#0284c7">?</text>
      `;
      mouthSVG = `<circle cx="45" cy="41" r="2.2" fill="#0f172a"/>`;
    } else if (expression === 'pleading') {
      eyesSVG = `
        <ellipse cx="37" cy="33" rx="5.2" ry="5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
        <ellipse cx="53" cy="33" rx="5.2" ry="5" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="37" cy="34" r="3" fill="#0f172a"/>
        <circle cx="53" cy="34" r="3" fill="#0f172a"/>
        <circle cx="38.5" cy="32.5" r="1.2" fill="#fff"/>
        <circle cx="54.5" cy="32.5" r="1.2" fill="#fff"/>
      `;
      mouthSVG = `<path d="M39 42 Q45 38 51 42" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/>`;
    } else {
      eyesSVG = `
        <path d="M32 31 L41 34" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M58 31 L49 34" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="37" cy="35" r="2.3" fill="#0f172a"/>
        <circle cx="53" cy="35" r="2.3" fill="#0f172a"/>
      `;
      mouthSVG = `<path d="M38 42 Q45 39 52 42" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>`;
    }

    return `
      <svg viewBox="0 0 90 102" width="68" height="78" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 5px 10px rgba(15,23,42,0.22));">
        <ellipse cx="34" cy="94" rx="10" ry="4.5" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="56" cy="94" rx="10" ry="4.5" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
        <rect x="31" y="82" width="7" height="10" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="52" y="82" width="7" height="10" fill="#fff" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M27 68 L63 68 L65 83 L48 83 L45 76 L42 83 L25 83 Z" fill="#60a5fa" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M22 46 C22 42, 68 42, 68 46 L70 68 L20 68 Z" fill="#fde047" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="45" y1="45" x2="45" y2="68" stroke="#0f172a" stroke-width="1.8"/>
        <!-- Brazos abajo / en jarras -->
        <path d="M22 48 L15 62 L21 65 L25 54" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
        <path d="M68 48 L75 62 L69 65 L65 54" fill="#fde047" stroke="#0f172a" stroke-width="2"/>
        <!-- Cabeza -->
        <ellipse cx="45" cy="31" rx="19" ry="16" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M26 26 C28 19, 62 19, 64 26 Q58 30 52 26 Q45 30 38 26 Q32 30 26 26 Z" fill="#0f172a"/>
        ${eyesSVG}
        ${mouthSVG}
        <!-- Piluso blanco -->
        <path d="M23 23 C24 8, 66 8, 67 23 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M16 25 Q45 18 74 25 Q68 29 45 26 Q22 29 16 25 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      </svg>
    `;
  }

  render() {
    this.containers.forEach(c => {
      c.innerHTML = `
        <div class="milo-speech-bubble">...</div>
        <div class="milo-avatar-holder">${this.getSVG('sleeping')}</div>
      `;
      c.addEventListener('click', e => {
        e.stopPropagation();
        this.onMascotClick();
      });
    });
  }

  _updateAllContainers(svgHTML) {
    this.containers.forEach(c => {
      const holder = c.querySelector('.milo-avatar-holder');
      if (holder) holder.innerHTML = svgHTML;
    });
  }

  setPlaying() {
    this.state = 'dancing';
    this.hideSpeechBubble();
    this._updateAllContainers(this.getSVG('dancing'));
    this.startNoteEmitter();
  }

  setPaused() {
    this.state = 'paused';
    this.stopNoteEmitter();
    const item = this.phrases[Math.floor(Math.random() * this.phrases.length)];
    this._updateAllContainers(this.getSVG('paused', item.expression));
    this.showSpeechBubble(item.text);
  }

  setStopped() {
    this.state = 'sleeping';
    this.stopNoteEmitter();
    this.hideSpeechBubble();
    this._updateAllContainers(this.getSVG('sleeping'));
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
        note.style.left = `${15 + Math.random() * 45}px`;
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
