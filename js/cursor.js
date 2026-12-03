/**
 * ====================================================================
 * MILO J - INTERACTIVE CARROT CURSOR SYSTEM (STICKER & SPRING PHYSICS)
 * ====================================================================
 * 1. Hotspot exacto: pico superior naranja (top-center) apuntando arriba.
 * 2. Ramitas verdes abajo con física de inercia/resorte al mover el mouse.
 * 3. Sin ojos ni boca (estilo sticker limpio).
 * 4. 4 Fases de mordisco en el medio, manteniendo siempre el pico guía.
 * 5. Migas diminutas cayendo por gravedad en cada mordisco.
 */

(function initCarrotCursor() {
  const isMouseDevice = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
  if (!isMouseDevice || ('ontouchstart' in window && !window.matchMedia('(any-pointer: fine)').matches)) {
    return;
  }

  // Ramillete de hojas verdes abajo (3 lóbulos apuntando hacia abajo, bordes negros + brillo amarillo pálido)
  const LEAVES_SVG = `
    <g id="carrotLeavesGroup" style="transform-origin: 32px 44px;">
      <!-- Hoja izquierda -->
      <path d="M30 43 C22 51, 10 54, 10 45 C10 38, 22 37, 29 40 Z"
            fill="#65a30d" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M13 48 C16 51, 22 50, 26 47" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
      <!-- Hoja derecha -->
      <path d="M34 43 C42 51, 54 54, 54 45 C54 38, 42 37, 35 40 Z"
            fill="#4d7c0f" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M51 48 C48 51, 42 50, 38 47" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round" opacity="0.85"/>
      <!-- Hoja central baja -->
      <path d="M27 43 C21 56, 21 68, 32 69 C43 68, 43 56, 37 43 Z"
            fill="#84cc16" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M26 64 C29 67, 35 67, 38 64" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round" opacity="0.9"/>
      <!-- Nervaduras oscuras -->
      <path d="M32 43 L32 62 M31 43 Q23 46 16 45 M33 43 Q41 46 48 45"
            stroke="#14532d" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    </g>
  `;

  const DEFS_SVG = `
    <defs>
      <linearGradient id="carrotBodyGrad" x1="32" y1="2" x2="32" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#dc2626"/>
        <stop offset="55%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#fb923c"/>
      </linearGradient>
    </defs>
  `;

  // 4 Fases (viewBox 0 0 64 76 — pico superior centrado en x=32, y=2)
  const SVGS = {
    // FASE 1: Zanahoria completa (sin ojos ni boca)
    state0: `
      <svg viewBox="0 0 64 76" width="46" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${DEFS_SVG}
        ${LEAVES_SVG}
        <!-- Cuerpo completo apuntando arriba -->
        <path d="M18 42 C16 32, 24 8, 32 2 C40 8, 48 32, 46 42 C41 45, 23 45, 18 42 Z"
              fill="url(#carrotBodyGrad)" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Borde inferior amarillo pálido junto a las hojas -->
        <path d="M21 42 Q32 45 43 42" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
        <!-- Surcos característicos -->
        <path d="M34 33 L44 33 M21 25 L31 25 M33 17 L40 17" stroke="#7f1d1d" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Destellos blancos tipo sticker -->
        <polygon points="22,34 24,36 22,38 20,36" fill="#ffffff"/>
        <polygon points="39,19 41.5,21.5 39,24 36.5,21.5" fill="#ffffff"/>
      </svg>
    `,

    // FASE 2: Primer mordisco en el medio (pico superior intacto)
    state1: `
      <svg viewBox="0 0 64 76" width="46" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${DEFS_SVG}
        ${LEAVES_SVG}
        <!-- Cuerpo con mordisco en la zona media derecha -->
        <path d="M18 42
                 C16 31, 24 8, 32 2
                 C38 7, 43 17, 45 24
                 Q36 25 37 30
                 Q34 34 38 37
                 Q43 38 46 42
                 C41 45, 23 45, 18 42 Z"
              fill="url(#carrotBodyGrad)" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round"/>
        <!-- Pulpa interior mordida -->
        <path d="M44 25 Q37 26 38 30 Q35 34 39 37" stroke="#fed7aa" stroke-width="2" stroke-linecap="round" fill="none"/>
        <path d="M21 42 Q32 45 43 42" stroke="#fef08a" stroke-width="2" stroke-linecap="round"/>
        <path d="M21 25 L30 25 M26 16 L33 16" stroke="#7f1d1d" stroke-width="2.3" stroke-linecap="round"/>
        <polygon points="22,34 24,36 22,38 20,36" fill="#ffffff"/>
      </svg>
    `,

    // FASE 3: Cuerpo medio muy comido, pico superior y hojas inferiores conectados
    state2: `
      <svg viewBox="0 0 64 76" width="46" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${DEFS_SVG}
        ${LEAVES_SVG}
        <!-- Pico superior + centro comido + base con hojas -->
        <path d="M20 42
                 Q26 38 28 33
                 Q25 28 28 23
                 Q26 19 27 15
                 C28 9, 30 5, 32 2
                 C34 5, 36 9, 37 15
                 Q38 20 35 24
                 Q38 29 35 34
                 Q38 39 44 42
                 C39 45, 25 45, 20 42 Z"
              fill="url(#carrotBodyGrad)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M29 32 L29 21 M35 32 L35 21" stroke="#fed7aa" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M29 12 L34 12" stroke="#7f1d1d" stroke-width="2" stroke-linecap="round"/>
      </svg>
    `,

    // FASE 4: Sin cuerpo central ni hojas (las hojas cayeron), queda el pico naranja guía
    state3: `
      <svg viewBox="0 0 64 76" width="46" height="56" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${DEFS_SVG}
        <!-- Pequeño pico naranja guía / semilla siempre visible en top-center -->
        <path d="M25 16 C26 9, 29 4, 32 2 C35 4, 38 9, 39 16 C35 18, 29 18, 25 16 Z"
              fill="url(#carrotBodyGrad)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M28 15 Q32 17 36 15" stroke="#fef08a" stroke-width="1.8" stroke-linecap="round"/>
        <polygon points="32,10 33.6,11.6 32,13.2 30.4,11.6" fill="#ffffff"/>
      </svg>
    `
  };

  // Solo el ramillete inferior para la caída en Fase 4
  const FALLING_LEAVES_ONLY_SVG = `
    <svg viewBox="0 34 64 42" width="46" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
      ${LEAVES_SVG}
    </svg>
  `;

  // Conejo blanco estilo sticker posicionado arriba de la zanahoria
  const RABBIT_SVG = `
    <svg viewBox="0 0 64 60" width="38" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Oreja izquierda -->
      <path d="M22 25 C17 12, 19 3, 25 3 C30 3, 31 13, 29 24 Z"
            fill="#ffffff" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M23.5 21 C21.5 13, 22.5 7, 25.5 7 C27.5 7, 28 13, 26.8 20 Z"
            fill="#fbcfe8"/>
      <!-- Oreja derecha -->
      <path d="M42 25 C47 12, 45 3, 39 3 C34 3, 33 13, 35 24 Z"
            fill="#ffffff" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M40.5 21 C42.5 13, 41.5 7, 38.5 7 C36.5 7, 36 13, 37.2 20 Z"
            fill="#fbcfe8"/>
      <!-- Cabeza redonda -->
      <ellipse cx="32" cy="36" rx="18" ry="15"
               fill="#ffffff" stroke="#0f172a" stroke-width="3.2"/>
      <!-- Mejillas rosadas -->
      <ellipse cx="20.5" cy="39" rx="3.4" ry="2.2" fill="#fda4af" opacity="0.8"/>
      <ellipse cx="43.5" cy="39" rx="3.4" ry="2.2" fill="#fda4af" opacity="0.8"/>
      <!-- Ojos con brillo -->
      <circle cx="24.5" cy="34.5" r="2.7" fill="#0f172a"/>
      <circle cx="23.7" cy="33.6" r="0.9" fill="#ffffff"/>
      <circle cx="39.5" cy="34.5" r="2.7" fill="#0f172a"/>
      <circle cx="38.7" cy="33.6" r="0.9" fill="#ffffff"/>
      <!-- Nariz y boquita -->
      <polygon points="32,37 29.8,39.8 34.2,39.8" fill="#fb7185"/>
      <path d="M28.5 41.5 Q30.2 43.8 32 41.5 Q33.8 43.8 35.5 41.5"
            stroke="#0f172a" stroke-width="2" stroke-linecap="round" fill="none"/>
      <!-- Patitas delanteras -->
      <ellipse cx="23" cy="51.5" rx="4.8" ry="3.6"
               fill="#ffffff" stroke="#0f172a" stroke-width="2.8"/>
      <ellipse cx="41" cy="51.5" rx="4.8" ry="3.6"
               fill="#ffffff" stroke="#0f172a" stroke-width="2.8"/>
    </svg>
  `;

  // Crear DOM del cursor
  const cursorContainer = document.createElement('div');
  cursorContainer.className = 'carrot-cursor-container';
  cursorContainer.style.display = 'block';

  const cursorGraphic = document.createElement('div');
  cursorGraphic.className = 'carrot-cursor-graphic';

  const rabbitWrap = document.createElement('div');
  rabbitWrap.className = 'cursor-rabbit';
  const rabbitInner = document.createElement('div');
  rabbitInner.className = 'cursor-rabbit-inner';
  rabbitInner.innerHTML = RABBIT_SVG;
  rabbitWrap.appendChild(rabbitInner);

  const cursorInner = document.createElement('div');
  cursorInner.className = 'carrot-cursor-inner';
  cursorInner.innerHTML = SVGS.state0;

  cursorGraphic.appendChild(rabbitWrap);
  cursorGraphic.appendChild(cursorInner);
  cursorContainer.appendChild(cursorGraphic);
  document.body.appendChild(cursorContainer);

  let mouseX = -100;
  let mouseY = -100;
  let lastMouseX = -100;
  let leafAngle = 0;
  let leafVel = 0;
  let currentState = 0; // 0, 1, 2, 3

  // Seguimiento exacto del puntero
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorContainer.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  }, { passive: true });

  // Física blanda de inercia/resorte para las hojas verdes inferiores
  function animateLeafPhysics() {
    const dx = mouseX - lastMouseX;
    lastMouseX = mouseX;

    // Al moverse a la derecha (dx > 0), las hojas que cuelgan abajo se inclinan a la izquierda (ángulo positivo en pivote superior)
    const targetTilt = Math.max(-26, Math.min(26, dx * 1.45));
    const stiffness = 0.16;
    const damping = 0.76;

    leafVel = (leafVel + (targetTilt - leafAngle) * stiffness) * damping;
    leafAngle += leafVel;

    const leavesEl = cursorInner.querySelector('#carrotLeavesGroup');
    if (leavesEl) {
      leavesEl.style.transform = `rotate(${leafAngle.toFixed(2)}deg)`;
    }

    requestAnimationFrame(animateLeafPhysics);
  }
  requestAnimationFrame(animateLeafPhysics);

  // Hover sobre elementos interactivos
  const interactiveSelectors = 'a, button, input, textarea, select, label, [role="button"], .clickable, .track-row, .era-chip, .tab-btn, .album-card, .lyric-line';
  document.addEventListener('mouseover', (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelectors)) {
      cursorInner.classList.add('is-hovering');
      rabbitInner.classList.add('is-hovering');
    }
  }, { passive: true });

  document.addEventListener('mouseout', (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelectors)) {
      cursorInner.classList.remove('is-hovering');
      rabbitInner.classList.remove('is-hovering');
    }
  }, { passive: true });

  // Migas diminutas cayendo por gravedad desde el centro de la zanahoria
  function spawnCrumbs(x, y, includeGreen = false) {
    const count = includeGreen ? 11 : 7;
    const orangePalette = ['#fb923c', '#f97316', '#ea580c', '#fed7aa', '#fef08a'];
    const greenPalette = ['#65a30d', '#84cc16', '#4d7c0f'];

    for (let i = 0; i < count; i++) {
      const crumb = document.createElement('div');
      crumb.className = 'carrot-crumb-particle';

      const useGreen = includeGreen && i % 2 === 0;
      const palette = useGreen ? greenPalette : orangePalette;
      const color = palette[Math.floor(Math.random() * palette.length)];

      const size = 3 + Math.random() * 3.5;
      const dx = (Math.random() - 0.5) * 44;
      const dy = 28 + Math.random() * 42;
      const rot = (Math.random() - 0.5) * 320;

      crumb.style.width = `${size}px`;
      crumb.style.height = `${size * 0.85}px`;
      crumb.style.backgroundColor = color;
      // Nace en la zona media de la zanahoria (debajo del pico)
      crumb.style.left = `${x + (Math.random() - 0.5) * 10}px`;
      crumb.style.top = `${y + 20 + (Math.random() - 0.5) * 8}px`;
      crumb.style.setProperty('--dx', `${dx}px`);
      crumb.style.setProperty('--dy', `${dy}px`);
      crumb.style.setProperty('--rot', `${rot}deg`);

      document.body.appendChild(crumb);
      setTimeout(() => crumb.remove(), 620);
    }
  }

  // Caída graciosa de las hojas verdes cuando se pasa a Fase 4
  function dropFallingLeaves(x, y) {
    const clone = document.createElement('div');
    clone.className = 'leaves-falling-clone';
    clone.style.left = `${x}px`;
    clone.style.top = `${y + 44}px`;
    clone.innerHTML = FALLING_LEAVES_ONLY_SVG;
    document.body.appendChild(clone);
    setTimeout(() => clone.remove(), 880);
  }

  let lastJumpTime = 0;
  let jumpTimeout = null;
  function triggerRabbitJump() {
    const now = performance.now();
    if (now - lastJumpTime < 90) return;
    lastJumpTime = now;
    clearTimeout(jumpTimeout);
    rabbitInner.classList.remove('is-jumping');
    void rabbitInner.offsetWidth;
    rabbitInner.classList.add('is-jumping');
    jumpTimeout = setTimeout(() => rabbitInner.classList.remove('is-jumping'), 470);
  }

  // Salto inmediato del conejo al presionar
  window.addEventListener('pointerdown', () => {
    triggerRabbitJump();
  }, { passive: true });

  // Ciclo de 4 fases al hacer clic
  window.addEventListener('click', (e) => {
    const clickX = e.clientX || mouseX;
    const clickY = e.clientY || mouseY;

    triggerRabbitJump();

    if (window.soundFX && typeof window.soundFX.playCrunch === 'function') {
      window.soundFX.playCrunch();
    }

    cursorInner.classList.remove('is-crunching');
    void cursorInner.offsetWidth;
    cursorInner.classList.add('is-crunching');
    setTimeout(() => cursorInner.classList.remove('is-crunching'), 180);

    if (currentState === 0) {
      currentState = 1;
      cursorInner.innerHTML = SVGS.state1;
      spawnCrumbs(clickX, clickY, false);
    } else if (currentState === 1) {
      currentState = 2;
      cursorInner.innerHTML = SVGS.state2;
      spawnCrumbs(clickX, clickY, false);
    } else if (currentState === 2) {
      currentState = 3;
      dropFallingLeaves(clickX, clickY);
      spawnCrumbs(clickX, clickY, true);
      cursorInner.innerHTML = SVGS.state3;
    } else {
      currentState = 0;
      cursorInner.innerHTML = SVGS.state0;
      cursorInner.classList.remove('bounce-respawn');
      void cursorInner.offsetWidth;
      cursorInner.classList.add('bounce-respawn');
      setTimeout(() => cursorInner.classList.remove('bounce-respawn'), 540);
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    cursorContainer.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursorContainer.style.opacity = '1';
  });

  window.addEventListener('touchstart', function onFirstTouch() {
    cursorContainer.style.display = 'none';
    window.removeEventListener('touchstart', onFirstTouch);
  }, { passive: true });
})();
