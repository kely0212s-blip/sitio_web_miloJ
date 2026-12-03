/**
 * ====================================================================
 * VINTAGE AESTHETIC SOUND EFFECTS ENGINE (Web Audio API)
 * ====================================================================
 * Generador nativo de efectos de sonido interactivos:
 * - Pop de burbuja vintage para clics y navegación
 * - Crunch para los mordiscos del cursor de zanahoria
 * - Whoosh 3D para el giro (flip) del reproductor
 * - Chime celestial para favoritos y acciones exitosas
 * Cero dependencias externas y latencia ultra baja.
 */

class SoundEffectsEngine {
  constructor() {
    this.audioCtx = null;
    this.muted = false;
    this.initContextOnFirstGesture();
  }

  initContextOnFirstGesture() {
    const unlock = () => {
      if (!this.audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) {
          this.audioCtx = new AudioContext();
        }
      } else if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      window.removeEventListener('click', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
    };

    window.addEventListener('click', unlock, { once: true });
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });
  }

  ensureContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Sonido de Pop / Clic burbuja vintage
  playPop(freq = 600, duration = 0.08) {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.8, this.audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.15, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {}
  }

  // Sonido de mordisco crunch para la zanahoria
  playCrunch() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const bufferSize = this.audioCtx.sampleRate * 0.06;
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const data = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }

      const noise = this.audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      filter.Q.value = 3.0;

      const gain = this.audioCtx.createGain();
      gain.gain.setValueAtTime(0.22, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.06);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      noise.start();
    } catch (e) {}
  }

  // Sonido de giro 3D (Whoosh)
  playFlip() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(540, this.audioCtx.currentTime + 0.12);
      osc.frequency.exponentialRampToValueAtTime(320, this.audioCtx.currentTime + 0.25);

      gain.gain.setValueAtTime(0.02, this.audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.18, this.audioCtx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.25);
    } catch (e) {}
  }

  // Sonido Chime para Favorito / Éxito
  playChime() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.50]; // Acorde C mayor
      notes.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime + idx * 0.05);

        gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + idx * 0.05 + 0.35);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(this.audioCtx.currentTime + idx * 0.05);
        osc.stop(this.audioCtx.currentTime + idx * 0.05 + 0.35);
      });
    } catch (e) {}
  }

  // SFX Arcade: Atrapar nota musical (+10)
  playCatchNote() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const t = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.09);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    } catch (e) {}
  }

  // SFX Arcade: Atrapar vinilo dorado (+25)
  playCatchVinyl() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const freqs = [659.25, 880, 1174.66];
      freqs.forEach((f, idx) => {
        const t = this.audioCtx.currentTime + idx * 0.045;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
      });
    } catch (e) {}
  }

  // SFX Arcade: Golpe/nota musical breve y suave al atrapar en la línea de acierto
  playRhythmHit(laneIdx = 2, isVinyl = false, isPerfect = false) {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const ctx = this.audioCtx;
      const t = ctx.currentTime;
      const scale = [329.63, 392.0, 440.0, 523.25, 587.33]; // E4, G4, A4, C5, D5
      const safeLane = Math.max(0, Math.min(scale.length - 1, Number(laneIdx) || 0));
      const baseFreq = scale[safeLane] * (isVinyl ? 1.5 : 1);

      // Micro-golpe táctil suave (kick/tap corto que no choca con la canción)
      const tapOsc = ctx.createOscillator();
      const tapGain = ctx.createGain();
      tapOsc.type = 'sine';
      tapOsc.frequency.setValueAtTime(175, t);
      tapOsc.frequency.exponentialRampToValueAtTime(72, t + 0.038);
      tapGain.gain.setValueAtTime(isPerfect ? 0.065 : 0.048, t);
      tapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.042);
      tapOsc.connect(tapGain);
      tapGain.connect(ctx.destination);
      tapOsc.start(t);
      tapOsc.stop(t + 0.045);

      // Nota melódica breve estilo piano/kalimba
      const noteOsc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      noteOsc.type = isPerfect ? 'triangle' : 'sine';
      noteOsc.frequency.setValueAtTime(baseFreq, t);
      noteGain.gain.setValueAtTime(0.001, t);
      noteGain.gain.linearRampToValueAtTime(isPerfect ? 0.095 : 0.075, t + 0.006);
      noteGain.gain.exponentialRampToValueAtTime(0.001, t + (isVinyl ? 0.16 : 0.12));
      noteOsc.connect(noteGain);
      noteGain.connect(ctx.destination);
      noteOsc.start(t);
      noteOsc.stop(t + (isVinyl ? 0.17 : 0.13));

      if (isVinyl) {
        const chimeOsc = ctx.createOscillator();
        const chimeGain = ctx.createGain();
        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(baseFreq * 1.5, t + 0.02);
        chimeGain.gain.setValueAtTime(0.045, t + 0.02);
        chimeGain.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
        chimeOsc.connect(chimeGain);
        chimeGain.connect(ctx.destination);
        chimeOsc.start(t + 0.02);
        chimeOsc.stop(t + 0.18);
      }
    } catch (e) {}
  }

  // SFX Arcade: Golpe con obstáculo / nota rota
  playHitObstacle() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      const t = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(210, t);
      osc.frequency.exponentialRampToValueAtTime(75, t + 0.22);
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.23);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(t);
      osc.stop(t + 0.23);
    } catch (e) {}
  }

  // SFX Arcade: Respuesta correcta en Trivia
  playCorrect() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      [523.25, 783.99].forEach((f, idx) => {
        const t = this.audioCtx.currentTime + idx * 0.07;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.12, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
      });
    } catch (e) {}
  }

  // SFX Arcade: Respuesta incorrecta en Trivia
  playWrong() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      [260, 195].forEach((f, idx) => {
        const t = this.audioCtx.currentTime + idx * 0.09;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.13, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    } catch (e) {}
  }

  // SFX Arcade: Fin de partida
  playGameOver() {
    if (this.muted) return;
    this.ensureContext();
    if (!this.audioCtx) return;

    try {
      [392, 349.23, 311.13, 261.63].forEach((f, idx) => {
        const t = this.audioCtx.currentTime + idx * 0.1;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
      });
    } catch (e) {}
  }

  toggleMute() {
    this.muted = !this.muted;
    document.dispatchEvent(new CustomEvent('soundMuteChanged', { detail: { muted: this.muted } }));
    return this.muted;
  }
}

// Instancia global
window.soundFX = new SoundEffectsEngine();
