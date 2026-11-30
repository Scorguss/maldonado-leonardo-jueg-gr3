/* ==========================================================================
   RIP & DEAL — INTERACTIVIDAD DEL PORTAL ESTILO WORLD OF WARCRAFT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. SISTEMA DE PARTÍCULAS (BRASAS Y POLVO DE CRIPTA ESTILO WOW)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('ember-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let embers = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initEmbers() {
    if (!canvas) return;
    resizeCanvas();
    embers = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + 0.7,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -(Math.random() * 0.65 + 0.2),
      alpha: Math.random() * 0.65 + 0.2,
      hue: Math.random() > 0.25 ? '#f8b700' : '#72e542'
    }));
  }

  function animateEmbers() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of embers) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.hue;
      ctx.shadowColor = p.hue;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animateEmbers);
  }

  window.addEventListener('resize', resizeCanvas);
  initEmbers();
  animateEmbers();

  /* ------------------------------------------------------------------------
     2. PARALLAX SUAVE EN EL HERO PRINCIPAL
     ------------------------------------------------------------------------ */
  const heroBg = document.getElementById('hero-bg');
  window.addEventListener('mousemove', (e) => {
    if (!heroBg) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    heroBg.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
  });

  /* ------------------------------------------------------------------------
     3. CRÓNICAS DE HISTORIA (5 CAPÍTULOS ESTILO THE WITCHER / WOW LORE)
     ------------------------------------------------------------------------ */
  const assetPrefix = window.RIP_WEB_ASSET_PREFIX || '../assets/';
  const LORE_CHAPTERS = [
    {
      badge: 'CAPÍTULO I · CRÓNICA POST-MORTEM',
      title: 'EL DÍA DESPUÉS DEL APOCALIPSIS',
      quote: '«Gruñíamos mirando al techo durante semanas… ya no quedaba ni un solo cerebro fresco que perseguir.»',
      desc: 'El apocalipsis pasó y convirtió a toda la humanidad en zombies. Pero nadie les advirtió la peor parte: sin humanos vivos para cazar, la eternidad se volvió insoportablemente aburrida.',
      img: `${assetPrefix}story_1.png`
    },
    {
      badge: 'CAPÍTULO II · EL DESPERTAR DEL AZAR',
      title: 'LA FIEBRE DE LAS APUESTAS',
      quote: '«Descubrimos que perder la quijada en una mala mano hacía latir nuestros corazones secos.»',
      desc: 'Buscando algo que hacer con sus siglos libres, las hordas abrieron las bóvedas de los antiguos casinos. Apostar fichas oxidadas devolvió la emoción a las criptas.',
      img: `${assetPrefix}story_2.png`
    },
    {
      badge: 'CAPÍTULO III · CLAUSURA E HIBERNACIÓN',
      title: '¿POR QUÉ SE APAGÓ EL JUEGO DE FRUTAS?',
      quote: '«Las 24 luces parpadeantes nos daban migraña necrótica… y Roko se comió los cables creyendo que eran lombrices.»',
      desc: 'Intentaron jugar a las máquinas tragamonedas de frutas, pero tantos destellos LED provocaban cortocircuitos en sus cerebros podridos. La máquina quedó en hibernación indefinida.',
      img: `${assetPrefix}story_3.png`
    },
    {
      badge: 'CAPÍTULO IV · LA LEY DEL 21',
      title: 'EL REY INDISCUTIBLE: BLACKJACK 21',
      quote: '«A un buen zombi no le gusta pensar demasiado. ¡Solo sumamos hasta 21 con los dedos que nos quedan!»',
      desc: 'El Póker exigía fingir caras que ya se les habían caído y el Ajedrez derretía sus neuronas. En cambio, el Blackjack 21 era directo, brutal y perfecto para mentes descomponiéndose.',
      img: `${assetPrefix}story_4.png`
    },
    {
      badge: 'CAPÍTULO V · EL SEÑOR DE LA BANCA',
      title: 'EL RETO DE DON PUTREFACTO',
      quote: '«Si logras dejarme sin un solo centavo en la mesa, te abriré las puertas del siguiente Casino.»',
      desc: 'En lo profundo del Río Estigio gobierna Don Putrefacto, el Crupier Eterno. Para avanzar por los 5 Casinos del Inframundo tendrás que vaciar su banca hasta dejarlo en $0.',
      img: `${assetPrefix}story_5.png`
    }
  ];

  let currentChapter = 0;
  const loreTabs = document.querySelectorAll('.lore-tab');
  const loreImg = document.getElementById('lore-active-img');
  const loreBadge = document.getElementById('lore-active-badge');
  const loreTitle = document.getElementById('lore-active-title');
  const loreQuote = document.getElementById('lore-active-quote');
  const loreDesc = document.getElementById('lore-active-desc');
  const loreCounter = document.getElementById('lore-counter');

  function setLoreChapter(index) {
    currentChapter = (index + LORE_CHAPTERS.length) % LORE_CHAPTERS.length;
    const ch = LORE_CHAPTERS[currentChapter];

    loreTabs.forEach((tab, idx) => {
      tab.classList.toggle('active', idx === currentChapter);
    });

    if (loreImg) {
      loreImg.style.opacity = '0.2';
      setTimeout(() => {
        loreImg.src = ch.img;
        loreImg.style.opacity = '1';
      }, 150);
    }
    if (loreBadge) loreBadge.textContent = ch.badge;
    if (loreTitle) loreTitle.textContent = ch.title;
    if (loreQuote) loreQuote.textContent = ch.quote;
    if (loreDesc) loreDesc.textContent = ch.desc;
    if (loreCounter) loreCounter.textContent = `${currentChapter + 1} / ${LORE_CHAPTERS.length}`;
  }

  loreTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setLoreChapter(Number(tab.dataset.chapter));
    });
  });

  document.getElementById('lore-prev')?.addEventListener('click', () => setLoreChapter(currentChapter - 1));
  document.getElementById('lore-next')?.addEventListener('click', () => setLoreChapter(currentChapter + 1));

  /* ------------------------------------------------------------------------
     4. HOTSPOTS INTERACTIVOS DE LA MESA EN 1.ª PERSONA
     ------------------------------------------------------------------------ */
  const TABLE_FEATURES = {
    crupier: {
      tag: '01 · JEFE DE MESA ARTICULADO',
      title: 'Don Putrefacto: Crupier Esquelético Vivo',
      desc: 'Dibujado con cráneo anatómico detallado, suturas craneales, costillas expuestas, abrigo con cuello de piel en doble capa y sombrero con pluma roja. Su mandíbula se articula al ritmo de cada frase sarcástica mientras sus manos esqueléticas reparten.',
      stat1Label: 'Regla de la Casa',
      stat1Val: 'Pide con 16 · Se planta en 17',
      stat2Label: 'Pago Blackjack Natural',
      stat2Val: '3 a 2 (1.5x instantáneo)',
      quote: '«¿Vienes a desplumarme o a dejarme tus últimos cartílagos en la mesa?»'
    },
    fichas: {
      tag: '02 · SISTEMA DE APUESTAS DE PIEDRA',
      title: 'Bandeja Tallada con 5 Fichas ($5 a $500)',
      desc: 'Ubicada en la esquina inferior izquierda de la mesa con 5 carriles tallados en roca volcánica y 5 contadores digitales LED verdes (0 a 99) que registran en tiempo real cuántas fichas de $5, $25, $50, $100 y $500 has lanzado al paño.',
      stat1Label: 'Denominaciones Oficiales',
      stat1Val: '$5 · $25 · $50 · $100 · $500',
      stat2Label: 'Contadores Integrados',
      stat2Val: '5 Pantallas LED de Conteo',
      quote: '«Desde moneditas de $5 hasta lingotes sangrientos de $500… ¡escoge tu veneno!»'
    },
    sabot: {
      tag: '03 · REPARTO Y ACCIÓN EN MESA',
      title: 'Sabot Acrílico y Mazo de 52 Cartas',
      desc: 'Dispensador en perspectiva 3D de donde Don Putrefacto extrae las cartas con animación de volteo tridimensional. Permite Pedir (Hit), Plantarse (Stand), Doblar Apuesta (Double Down) o Limpiar el círculo central.',
      stat1Label: 'Baraja Completa',
      stat1Val: '52 Cartas + Reverso Cripta',
      stat2Label: 'Atajos Rápidos',
      stat2Val: 'ESPACIO (Pedir) · S (Plantarse) · D (Doblar)',
      quote: '«Mis falanges no hacen trampa… ¡bueno, casi nunca!»'
    },
    grimorio: {
      tag: '04 · MANUAL DEL INFRAMUNDO',
      title: 'Grimorio Interactivo «REGLAS»',
      desc: 'Encuadernado en cuero envejecido con esquineros metálicos, lomo nervado y un cráneo grabado en portada. Al hacer clic sobre él en plena partida, despliega el pergamino con todas las reglas y pagos del Blackjack 21.',
      stat1Label: 'Valor del As',
      stat1Val: 'Flexible: 1 u 11 puntos',
      stat2Label: 'Condición de Nivel',
      stat2Val: 'Dejar la banca del Crupier en $0',
      quote: '«Lee bien el grimorio, mortal… no acepto reclamaciones después del entierro.»'
    }
  };

  const hotspots = document.querySelectorAll('.hotspot');
  const featTag = document.getElementById('feat-tag');
  const featTitle = document.getElementById('feat-title');
  const featDesc = document.getElementById('feat-desc');
  const featStats = document.getElementById('feat-stats');
  const chipQuote = document.getElementById('chip-quote');

  hotspots.forEach((btn) => {
    btn.addEventListener('click', () => {
      hotspots.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const data = TABLE_FEATURES[btn.dataset.feature];
      if (!data) return;

      if (featTag) featTag.textContent = data.tag;
      if (featTitle) featTitle.textContent = data.title;
      if (featDesc) featDesc.textContent = data.desc;
      if (featStats) {
        featStats.innerHTML = `
          <div class="stat-pill">
            <span class="stat-label">${data.stat1Label}</span>
            <span class="stat-val">${data.stat1Val}</span>
          </div>
          <div class="stat-pill">
            <span class="stat-label">${data.stat2Label}</span>
            <span class="stat-val">${data.stat2Val}</span>
          </div>
        `;
      }
      if (chipQuote) chipQuote.innerHTML = `💬 <strong>Don Putrefacto:</strong> <em>${data.quote}</em>`;
    });
  });

  document.querySelectorAll('.chip-token').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.quote;
      if (chipQuote && q) {
        chipQuote.innerHTML = `💬 <strong>Don Putrefacto:</strong> <em>${q}</em>`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. SELECTOR DE LOS 5 CASINOS Y SUS TAPICES DE MESA
     ------------------------------------------------------------------------ */
  const REALMS_DATA = [
    {
      diff: 'DIFICULTAD: INICIADO (NIVEL 1)',
      bank: 'BANCA DEL CRUPIER: $250',
      title: 'Casino I — El Ataúd Dorado',
      desc: 'Construido sobre un antiguo banco subterráneo inundado por el río de lodo verde. Aquí llegan los recién convertidos con sus primeras monedas oxidadas intentando desplumar a Don Putrefacto por primera vez.',
      win: 'Reducir los $250 del Crupier a $0',
      feltSpec: 'Fieltro Verde Esmeralda (#3B8C75) con entramado de ondas tóxicas',
      unlock: 'Acceso en barca a Casino II: La Ruleta Podrida',
      caption: 'Tapiz I: Verde Esmeralda de Cripta (Ondas del Río Tóxico)',
      feltBg: 'radial-gradient(circle at 50% 35%, #48a88d 0%, #3b8c75 60%, #1d4d3e 100%)',
      feltBorder: '#b8e866',
      emblem: '⚰️'
    },
    {
      diff: 'DIFICULTAD: VETERANO (NIVEL 2)',
      bank: 'BANCA DEL CRUPIER: $400',
      title: 'Casino II — La Ruleta Podrida',
      desc: 'Una taberna pantanosa donde los barriles destilan licor de musgo y las mesas están talladas con rombos de cantina. Don Putrefacto sube las apuestas y no perdona errores de cálculo.',
      win: 'Reducir los $400 del Crupier a $0',
      feltSpec: 'Fieltro Verde Musgo (#4D6B3C) con tramado de rombos de cantina',
      unlock: 'Acceso en barca a Casino III: Feria del Hoyo Negro',
      caption: 'Tapiz II: Verde Musgo de Taberna (Rombos de Cantina)',
      feltBg: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 14px, transparent 14px 28px), radial-gradient(circle, #5d8049, #334927)',
      feltBorder: '#d7f266',
      emblem: '🎲'
    },
    {
      diff: 'DIFICULTAD: DESAFIANTE (NIVEL 3)',
      bank: 'BANCA DEL CRUPIER: $600',
      title: 'Casino III — Feria del Hoyo Negro',
      desc: 'Bajo una gigantesca carpa de circo abandonada, los payasos no-muertos observan cada mano. El paño púrpura real con franjas radiales exige nervios de acero y doblar en el momento exacto.',
      win: 'Reducir los $600 del Crupier a $0',
      feltSpec: 'Fieltro Púrpura Real (#3C2E6B) con franjas radiales de circo',
      unlock: 'Acceso en barca a Casino IV: Búnker del Colmillo',
      caption: 'Tapiz III: Púrpura Real de Carpa (Franjas Radiales de Circo)',
      feltBg: 'repeating-conic-gradient(from 0deg, #3c2e6b 0deg 15deg, #2d2154 15deg 30deg)',
      feltBorder: '#f066ff',
      emblem: '🎪'
    },
    {
      diff: 'DIFICULTAD: PESADILLA (NIVEL 4)',
      bank: 'BANCA DEL CRUPIER: $900',
      title: 'Casino IV — Búnker del Colmillo',
      desc: 'Una fortaleza militar blindada rodeada de camiones oxidados y fuego. Su tapiz color carbón y brasas lleva grabadas las huellas de neumáticos del convoy apocalíptico.',
      win: 'Reducir los $900 del Crupier a $0',
      feltSpec: 'Fieltro Carbón y Brasas (#5C261A) con anillos de fuego y huellas',
      unlock: 'Acceso en barca a Casino V: Trono del Rey Lich',
      caption: 'Tapiz IV: Carbón y Brasas de Convoy (Anillos de Fuego)',
      feltBg: 'radial-gradient(circle, #7a3324 0%, #5c261a 55%, #2b100a 100%)',
      feltBorder: '#ff944d',
      emblem: '🔥'
    },
    {
      diff: 'DIFICULTAD: REY LICH (NIVEL 5 · FINAL)',
      bank: 'BANCA DEL CRUPIER: $1,500',
      title: 'Casino V — Trono del Rey Lich',
      desc: 'La catedral gótica suprema al final del Río Estigio. Con $1,500 en su reserva y un tapiz carmesí imperial bordado en oro con filigrana de rosetón, aquí se decide quién es el verdadero amo del inframundo.',
      win: 'Reducir los $1,500 del Crupier a $0 y coronarte Rey del 21',
      feltSpec: 'Fieltro Carmesí Imperial (#6B1426) con filigrana gótica dorada',
      unlock: 'Trofeo Supremo y Dominio Total de los 5 Casinos',
      caption: 'Tapiz V: Carmesí Imperial y Oro (Rosetón Gótico de Catedral)',
      feltBg: 'radial-gradient(circle, #8f1b33 0%, #6b1426 60%, #330811 100%)',
      feltBorder: '#ffd966',
      emblem: '👑'
    }
  ];

  const realmBtns = document.querySelectorAll('.realm-btn');
  const realmDiff = document.getElementById('realm-diff');
  const realmBank = document.getElementById('realm-bank');
  const realmTitle = document.getElementById('realm-title');
  const realmDesc = document.getElementById('realm-desc');
  const realmWin = document.getElementById('realm-win');
  const realmFeltSpec = document.getElementById('realm-felt-spec');
  const realmUnlock = document.getElementById('realm-unlock');
  const realmTapestryName = document.getElementById('realm-tapestry-name');
  const tapestryFelt = document.getElementById('tapestry-felt');
  const tapestryEmblem = document.getElementById('tapestry-emblem');

  realmBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      realmBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const r = REALMS_DATA[Number(btn.dataset.realm)];
      if (!r) return;

      if (realmDiff) realmDiff.textContent = r.diff;
      if (realmBank) realmBank.textContent = r.bank;
      if (realmTitle) realmTitle.textContent = r.title;
      if (realmDesc) realmDesc.textContent = r.desc;
      if (realmWin) realmWin.textContent = r.win;
      if (realmFeltSpec) realmFeltSpec.textContent = r.feltSpec;
      if (realmUnlock) realmUnlock.textContent = r.unlock;
      if (realmTapestryName) realmTapestryName.textContent = r.caption;
      if (tapestryFelt) {
        tapestryFelt.style.background = r.feltBg;
        tapestryFelt.style.borderColor = r.feltBorder;
      }
      if (tapestryEmblem) tapestryEmblem.textContent = r.emblem;
    });
  });

  /* ------------------------------------------------------------------------
     6. DEMO EMBEBIDA Y LIGHTBOX DE GALERÍA
     ------------------------------------------------------------------------ */
  const gameIframe = document.getElementById('game-iframe');
  document.getElementById('btn-reload-iframe')?.addEventListener('click', () => {
    if (gameIframe) {
      gameIframe.src = gameIframe.src;
    }
  });

  const modal = document.getElementById('wow-modal');
  const modalImg = document.getElementById('modal-img');
  const modalCaption = document.getElementById('modal-caption');

  function openModal(src, caption) {
    if (!modal || !modalImg) return;
    modalImg.src = src;
    if (modalCaption) modalCaption.textContent = caption || '';
    modal.classList.add('open');
  }

  function closeModal() {
    modal?.classList.remove('open');
  }

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      const full = item.dataset.full;
      const cap = item.querySelector('figcaption')?.textContent;
      if (full) openModal(full, cap);
    });
  });

  document.getElementById('btn-open-trailer')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('historia')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-close-bg')?.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ------------------------------------------------------------------------
     7. COPIAR ARCHIVO YAML DE CI/CD AL PORTAPAPELES
     ------------------------------------------------------------------------ */
  const btnCopyYaml = document.getElementById('btn-copy-yaml');
  const yamlCodeContent = document.getElementById('yaml-code-content');
  btnCopyYaml?.addEventListener('click', () => {
    if (!yamlCodeContent) return;
    navigator.clipboard.writeText(yamlCodeContent.innerText).then(() => {
      const prev = btnCopyYaml.textContent;
      btnCopyYaml.textContent = '✓ ¡YAML Copiado!';
      setTimeout(() => {
        btnCopyYaml.textContent = prev;
      }, 1800);
    });
  });
});
