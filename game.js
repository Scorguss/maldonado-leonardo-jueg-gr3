/**
 * RIP & DEAL (RIR & Deal) — BLACKJACK 21 POST-MORTEM (ISWD823 - EPN)
 * - Escenario de juego en primera persona dibujado procedimentalmente con alto nivel de detalle estilo cómic
 *   (sombreado halftone, achurado de tinta, anatomía ósea detallada en cráneo, mandíbula, costillas, falanges,
 *   pelaje con mechones individuales y pluma detallada).
 * - Bandeja de piedra con las 5 denominaciones completas de fichas: $5, $25, $50, $100 y $500 con sus 5 contadores digitales.
 * - Cada uno de los 5 Casinos (Niveles 1 al 5) tiene su propio diseño exclusivo de tapiz de mesa, emblema central y acabado de borde.
 */

// ============================================================================
// 1. MOTOR DE AUDIO SINTETIZADO (Web Audio API)
// ============================================================================
class SoundEngine {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.volume = 0.8;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                this.ctx = new AudioContext();
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    get effVol() {
        return this.muted ? 0 : this.volume;
    }

    toggleMute() {
        this.muted = !this.muted;
        return this.muted;
    }

    setVolume(val) {
        this.volume = Math.max(0, Math.min(1, val));
    }

    playStoneClack(pitch = 1.0) {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(165 * pitch, now);
        osc.frequency.exponentialRampToValueAtTime(55 * pitch, now + 0.08);

        gain.gain.setValueAtTime(0.32 * this.effVol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
    }

    playWitcherChord(step = 0) {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        const rootFreqs = [110, 123.47, 130.81, 146.83, 98];
        const base = rootFreqs[step % rootFreqs.length];

        [base, base * 1.5, base * 1.8].forEach((freq, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = idx === 0 ? 'sawtooth' : 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.985, now + 1.1);

            const filter = this.ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(420, now);

            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.11 * this.effVol, now + 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 1.15);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 1.15);
        });
    }

    playCardDeal() {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        const bufferSize = Math.floor(this.ctx.sampleRate * 0.11);
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1200, now);
        filter.frequency.exponentialRampToValueAtTime(420, now + 0.11);
        filter.Q.value = 3.0;

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.26 * this.effVol, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.11);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start(now);
    }

    playChip() {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(1850, now);
        osc.frequency.exponentialRampToValueAtTime(720, now + 0.065);

        gain.gain.setValueAtTime(0.28 * this.effVol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.065);
    }

    playCardFlip() {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.08);

        gain.gain.setValueAtTime(0.2 * this.effVol, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
    }

    playWin() {
        if (this.effVol <= 0 || !this.ctx) return;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, index) => {
            const start = this.ctx.currentTime + index * 0.085;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0, start);
            gain.gain.linearRampToValueAtTime(0.22 * this.effVol, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(start);
            osc.stop(start + 0.35);
        });
    }

    playBlackjack() {
        if (this.effVol <= 0 || !this.ctx) return;
        const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
        notes.forEach((freq, index) => {
            const start = this.ctx.currentTime + index * 0.075;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0, start);
            gain.gain.linearRampToValueAtTime(0.25 * this.effVol, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(start);
            osc.stop(start + 0.45);
        });
    }

    playBust() {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.35);

        gain.gain.setValueAtTime(0.22 * this.effVol, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
    }

    playPush() {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        [440, 554.37].forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            const start = now + i * 0.12;

            osc.type = 'sine';
            osc.frequency.value = freq;

            gain.gain.setValueAtTime(0.16 * this.effVol, start);
            gain.gain.exponentialRampToValueAtTime(0.01, start + 0.3);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(start);
            osc.stop(start + 0.3);
        });
    }

    playVoiceBlip(basePitch = 155) {
        if (this.effVol <= 0 || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        const freq = basePitch + (Math.random() * 34 - 17);
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.82, now + 0.04);

        gain.gain.setValueAtTime(0.08 * this.effVol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
    }
}

const sounds = new SoundEngine();
window.soundManager = sounds;

// ============================================================================
// 2. DATOS DE LOS 5 CASINOS (CADA UNO CON SU DISEÑO DE TAPIZ EXCLUSIVO)
// ============================================================================
const CASINO_LEVELS = [
    {
        id: 1,
        name: 'Casino 1: Cripta del Río Tóxico',
        subtitle: 'Tapiz Esmeralda del Barco Fantasma',
        minBet: 5,
        startBankroll: 1000,
        dealerStartBankroll: 500,
        spotlightColor: 0x64dfdf,
        tapestry: {
            feltCenter: '#3b8c75',
            feltMid: '#286654',
            feltEdge: '#153b30',
            woodTop: '#6c523b',
            woodMid: '#4f3a28',
            woodBottom: '#291d14',
            accentLine: '#a3e635',
            patternType: 'crypt_waves',
            emblemLabel: '⚓ CRIPTA DEL RÍO ⚓'
        },
        nodePos: { x: 298, y: 445 },
        desc: 'Deja al Crupier sin un centavo ($0 de sus $500) para desbloquear el Casino 2.'
    },
    {
        id: 2,
        name: 'Casino 2: Taberna "El Hueso Roto"',
        subtitle: 'Tapiz Musgo y Rombos de Cantina',
        minBet: 25,
        startBankroll: 1000,
        dealerStartBankroll: 800,
        spotlightColor: 0xa3e635,
        tapestry: {
            feltCenter: '#4d6b3c',
            feltMid: '#374f2a',
            feltEdge: '#1e2e16',
            woodTop: '#7f4f24',
            woodMid: '#583101',
            woodBottom: '#2b1700',
            accentLine: '#facc15',
            patternType: 'tavern_diamonds',
            emblemLabel: '🦴 EL HUESO ROTO 🦴'
        },
        nodePos: { x: 812, y: 495 },
        desc: 'Donde la máquina de frutas quedó en hibernación. Deja al Crupier sin sus $800.'
    },
    {
        id: 3,
        name: 'Casino 3: Circo Carnavalesco Zombi',
        subtitle: 'Tapiz Carpa Real Púrpura y Cian',
        minBet: 50,
        startBankroll: 1200,
        dealerStartBankroll: 1200,
        spotlightColor: 0x38bdf8,
        tapestry: {
            feltCenter: '#3c2e6b',
            feltMid: '#281d4a',
            feltEdge: '#150e2b',
            woodTop: '#7f1d1d',
            woodMid: '#571111',
            woodBottom: '#2b0707',
            accentLine: '#38bdf8',
            patternType: 'circus_stripes',
            emblemLabel: '🎪 CIRCO POST-MORTEM 🎪'
        },
        nodePos: { x: 1120, y: 508 },
        desc: 'El Blackjack reina porque nadie piensa. Deja al Crupier sin sus $1,200.'
    },
    {
        id: 4,
        name: 'Casino 4: Convoy en Llamas',
        subtitle: 'Tapiz Asfalto y Brasa Incandescente',
        minBet: 100,
        startBankroll: 1500,
        dealerStartBankroll: 1800,
        spotlightColor: 0xf97316,
        tapestry: {
            feltCenter: '#5c261a',
            feltMid: '#3d1710',
            feltEdge: '#1f0a06',
            woodTop: '#475569',
            woodMid: '#334155',
            woodBottom: '#1e293b',
            accentLine: '#f97316',
            patternType: 'convoy_flames',
            emblemLabel: '🔥 CONVOY EN LLAMAS 🔥'
        },
        nodePos: { x: 715, y: 302 },
        desc: 'Apuestas de alto calibre entre camiones en llamas. Quítale sus $1,800 al Crupier.'
    },
    {
        id: 5,
        name: 'Casino 5: Catedral del Gran Casino',
        subtitle: 'Tapiz Terciopelo Imperial Carmesí y Oro',
        minBet: 100,
        startBankroll: 2000,
        dealerStartBankroll: 2500,
        spotlightColor: 0xfacc15,
        tapestry: {
            feltCenter: '#6b1426',
            feltMid: '#470b18',
            feltEdge: '#24040b',
            woodTop: '#334155',
            woodMid: '#1e293b',
            woodBottom: '#0f172a',
            accentLine: '#ffd700',
            patternType: 'cathedral_rose',
            emblemLabel: '👑 CATEDRAL REAL 👑'
        },
        nodePos: { x: 895, y: 242 },
        desc: 'El duelo final en la colina de los relámpagos. ¡Deja a Don Putrefacto sin sus $2,500!'
    }
];

const DEALER_QUOTES = {
    welcome: [
        '«¡Bienvenidos a mi mesa! Para pasar al siguiente Casino tendrás que dejarme sin un centavo ($0).»',
        '«Aquí nadie piensa, ¡solo sumamos hasta 21! Aunque a ti te faltan dedos para contar.»',
        '«Tienes fichas de $5 hasta $500 en la bandeja de piedra. ¡Elige sin miedo!»',
        '«La ventaja de ser un esqueleto es que nadie puede leer mi cara de póker.»',
        '«Si olvidaste cómo sumar hasta 21, toca el libro de REGLAS con la calavera a tu derecha.»'
    ],
    bet: [
        '«¿Esa es tu apuesta? ¡Hasta un zombi sin brazos arriesgaría una ficha de $500!»',
        '«Las fichas suenan a música celestial para mis oídos sin tímpanos.»',
        '«Apuesta colocada sobre el tapiz. ¿Repartimos o te tiemblan los huesos?»',
        '«Buena pila de fichas... quedará preciosa dentro de mi bóveda.»'
    ],
    deal: [
        '«Repartiendo naipes desde el zapato... ¡Intenten no morder los Ases!»',
        '«Ahí van las cartas. Mi regla sin pensar: pido con 16, me planto en 17.»',
        '«¡Dedos podridos fuera del mazo! Repartiendo suerte post-mortem...»',
        '«Veamos si la fortuna sonríe a los descerebrados esta noche.»'
    ],
    playerHit: [
        '«¿Otra carta? ¡Valiente para alguien que ya tiene un pie en la tumba!»',
        '«Ahí tienes, espero que te pases de 21, jejeje...»',
        '«¡Una más! Si llegas a 22 tu billetera pasa a mejor vida.»',
        '«Pidiendo carta sin pensar... como buen sobreviviente del apocalipsis.»'
    ],
    playerStand: [
        '«¿Te plantas ahí? Veamos qué esconde mi carta oculta...»',
        '«Mi turno. Ni siquiera tengo que usar neuronas: la regla de la cripta manda.»',
        '«¿Eso es todo? Mis costillas sienten que te quedaste corto.»'
    ],
    playerDouble: [
        '«¡¡DOBLAS LA APUESTA!! ¡Así me gusta, todo o nada en el más allá!»',
        '«¡Doble riesgo y una sola carta! Veamos si me dejas en la calle o te desplumo.»'
    ],
    playerWin: [
        '«¡Maldición! ¡Me estás dejando sin fondos en este Casino!»',
        '«¡Agh! Mis costillas crujen de rabia... ¡Cuidado con dejarme en $0!»',
        '«¡Increíble! ¡Me quitaste fichas sin usar ni media sinapsis!»',
        '«¡Sigue así y tendré que empeñar mi sombrero con pluma roja!»'
    ],
    playerBlackjack: [
        '«¡¡21 NATURAL!! ¡Se me acaba de desencajar la mandíbula! ¡Paga 3 a 2!»',
        '«¡Por todos los sepulcros! ¡BLACKJACK! ¡Golpe directo a mi bóveda!»',
        '«¡21 de golpe! ¡Hasta mi pluma roja perdió el color del susto!»'
    ],
    dealerWin: [
        '«¡Jajaja! ¡Tus fichas engordan mi bóveda post-mortem!»',
        '«¡Te pasaste o te quedaste corto! Nunca me dejarás en $0 jugando así.»',
        '«¡La Casa de Don Putrefacto siempre cobra su tributo!»',
        '«¡Gracias por la donación, cerebro seco! ¿Otra mano?»'
    ],
    push: [
        '«¡Empate! Mi bóveda sigue intacta y tú conservas tus huesos.»',
        '«¡Tablas! Ni tú ni yo gastamos neuronas en esta mano.»'
    ]
};

window.GameState = {
    selectedCasinoId: 1,
    unlockedCasinoMax: 1,
    hasSeenBlockCinematic: false
};

// ============================================================================
// 3. GENERADOR PROCEDIMENTAL DE ALTO DETALLE (CÓMIC / HALFTONE / TAPICES 1..5)
// ============================================================================
class AssetFactory {
    // 3.1 Salón del Casino de Fondo con mampostería detallada, grietas, pilares y mesas
    static generateCasinoHallAndTable(scene) {
        const key = 'table_hall_bg';
        if (scene.textures.exists(key)) return;

        const w = 1376;
        const h = 768;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        // 1. Techo y Pared de Fondo con degradado profundo y textura de ladrillos
        const wallGrad = ctx.createLinearGradient(0, 0, 0, 500);
        wallGrad.addColorStop(0, '#051215');
        wallGrad.addColorStop(0.32, '#0f2c30');
        wallGrad.addColorStop(1, '#183f44');
        ctx.fillStyle = wallGrad;
        ctx.fillRect(0, 0, w, 500);

        // Ladrillos y grietas de tinta en las paredes
        ctx.strokeStyle = 'rgba(5, 11, 13, 0.45)';
        ctx.lineWidth = 2;
        for (let by = 185; by < 395; by += 28) {
            const offset = (by % 56 === 0) ? 0 : 32;
            for (let bx = offset; bx < w; bx += 64) {
                ctx.strokeRect(bx, by, 64, 28);
            }
        }

        // Cornisa del techo con moldura doble
        ctx.strokeStyle = '#050b0d';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(0, 165);
        ctx.lineTo(200, 130);
        ctx.lineTo(1176, 130);
        ctx.lineTo(w, 165);
        ctx.stroke();

        ctx.strokeStyle = '#265359';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 171);
        ctx.lineTo(200, 136);
        ctx.lineTo(1176, 136);
        ctx.lineTo(w, 171);
        ctx.stroke();

        // 2. Friso luminoso de rombos verdes y amarillos con marco remachado
        ctx.fillStyle = '#133134';
        ctx.strokeStyle = '#050b0d';
        ctx.lineWidth = 3.5;
        ctx.fillRect(200, 168, 976, 28);
        ctx.strokeRect(200, 168, 976, 28);
        for (let rx = 224; rx < 1160; rx += 30) {
            ctx.fillStyle = '#a3e635';
            ctx.beginPath();
            ctx.moveTo(rx, 174);
            ctx.lineTo(rx + 8, 182);
            ctx.lineTo(rx, 190);
            ctx.lineTo(rx - 8, 182);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(rx, 182, 2.2, 0, Math.PI * 2);
            ctx.fill();
        }

        // Friso pared izquierda en perspectiva
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 196);
        ctx.lineTo(200, 168);
        ctx.lineTo(200, 196);
        ctx.lineTo(0, 226);
        ctx.closePath();
        ctx.fillStyle = '#173a32';
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
            const px = 22 + i * 38;
            const py = 207 - i * 5;
            ctx.fillStyle = '#a3e635';
            ctx.beginPath();
            ctx.moveTo(px, py - 7);
            ctx.lineTo(px + 9, py);
            ctx.lineTo(px, py + 7);
            ctx.lineTo(px - 9, py);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        // Friso pared derecha en perspectiva
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(1176, 168);
        ctx.lineTo(w, 196);
        ctx.lineTo(w, 226);
        ctx.lineTo(1176, 196);
        ctx.closePath();
        ctx.fillStyle = '#173a32';
        ctx.fill();
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
            const px = 1198 + i * 38;
            const py = 185 + i * 5;
            ctx.fillStyle = '#a3e635';
            ctx.beginPath();
            ctx.moveTo(px, py - 7);
            ctx.lineTo(px + 9, py);
            ctx.lineTo(px, py + 7);
            ctx.lineTo(px - 9, py);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        // Ventanas neón y letrero con flecha a la izquierda
        ctx.fillStyle = '#a3e635';
        ctx.strokeStyle = '#050b0d';
        ctx.lineWidth = 3;
        [[42, 232, 32, 92], [102, 240, 34, 82], [150, 248, 30, 72]].forEach(([wx, wy, ww, wh]) => {
            ctx.fillRect(wx, wy, ww, wh);
            ctx.strokeRect(wx, wy, ww, wh);
            ctx.fillStyle = '#d9f99d';
            ctx.fillRect(wx + 4, wy + 4, 8, wh - 8);
            ctx.fillStyle = '#a3e635';
        });

        // 3. Los 4 Pilares de Piedra con estrías verticales, grietas y capitel tallado
        const pillars = [225, 495, 865, 1135];
        pillars.forEach(px => {
            const pGrad = ctx.createLinearGradient(px - 28, 0, px + 28, 0);
            pGrad.addColorStop(0, '#14282b');
            pGrad.addColorStop(0.4, '#244549');
            pGrad.addColorStop(1, '#102022');
            ctx.fillStyle = pGrad;
            ctx.strokeStyle = '#050b0d';
            ctx.lineWidth = 3.5;
            ctx.fillRect(px - 26, 138, 52, 290);
            ctx.strokeRect(px - 26, 138, 52, 290);

            // Estrías y grietas del pilar
            ctx.strokeStyle = '#0c181a';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(px - 10, 152);
            ctx.lineTo(px - 10, 410);
            ctx.moveTo(px + 10, 152);
            ctx.lineTo(px + 10, 410);
            ctx.moveTo(px - 26, 225);
            ctx.lineTo(px - 12, 235);
            ctx.lineTo(px - 18, 248);
            ctx.stroke();

            // Capitel y base
            ctx.fillStyle = '#2b5257';
            ctx.strokeStyle = '#050b0d';
            ctx.lineWidth = 3;
            ctx.fillRect(px - 34, 128, 68, 18);
            ctx.strokeRect(px - 34, 128, 68, 18);
            ctx.fillRect(px - 30, 146, 60, 10);
            ctx.strokeRect(px - 30, 146, 60, 10);
        });

        // 4. Multitud de siluetas detalladas (con sombreros, cráneos y hombros)
        ctx.fillStyle = '#0f262a';
        const bgCrowdX = [35, 70, 115, 295, 340, 445, 535, 835, 920, 1020, 1060, 1095, 1310];
        bgCrowdX.forEach((cx, i) => {
            const cy = 285 + (i % 3) * 8;
            ctx.beginPath();
            ctx.arc(cx, cy - 26, 11, 0, Math.PI * 2);
            ctx.fill();
            if (i % 2 === 0) {
                ctx.fillRect(cx - 14, cy - 36, 28, 4);
                ctx.fillRect(cx - 9, cy - 46, 18, 10);
            }
            ctx.beginPath();
            ctx.roundRect(cx - 16, cy - 14, 32, 70, 10);
            ctx.fill();
        });

        // 5. Mesas secundarias del salón con fichas y cartas en miniatura
        const bgTables = [
            { x: 140, y: 382, w: 230, h: 48 },
            { x: 455, y: 365, w: 185, h: 40 },
            { x: 920, y: 365, w: 185, h: 40 },
            { x: 1245, y: 382, w: 225, h: 48 }
        ];
        bgTables.forEach(t => {
            ctx.fillStyle = '#182224';
            ctx.strokeStyle = '#050b0d';
            ctx.lineWidth = 3;
            ctx.fillRect(t.x - t.w * 0.38, t.y + 10, 12, 85);
            ctx.strokeRect(t.x - t.w * 0.38, t.y + 10, 12, 85);
            ctx.fillRect(t.x + t.w * 0.34, t.y + 10, 12, 85);
            ctx.strokeRect(t.x + t.w * 0.34, t.y + 10, 12, 85);

            ctx.fillStyle = '#4a3b2c';
            ctx.beginPath();
            ctx.roundRect(t.x - t.w / 2, t.y - t.h / 2, t.w, t.h, 12);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#2d6a5b';
            ctx.beginPath();
            ctx.roundRect(t.x - t.w / 2 + 10, t.y - t.h / 2 + 6, t.w - 20, t.h - 14, 8);
            ctx.fill();

            // Mini fichas sobre las mesas de fondo
            ctx.fillStyle = '#a3e635';
            ctx.beginPath();
            ctx.ellipse(t.x - 18, t.y - 2, 6, 3, 0, 0, Math.PI * 2);
            ctx.ellipse(t.x + 12, t.y, 5, 2.5, 0, 0, Math.PI * 2);
            ctx.fill();
        });

        scene.textures.addCanvas(key, canvas);
    }

    // 3.2 Genera un Tapiz de Mesa Diferente para cada uno de los 5 Niveles (table_foreground_1..5)
    static generateForegroundTableForLevel(scene, levelConfig) {
        const key = `table_foreground_${levelConfig.id}`;
        if (scene.textures.exists(key)) return;

        const tap = levelConfig.tapestry;
        const w = 1376;
        const h = 768;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        const cx = 688;
        const cy = 895;
        const rx = 860;
        const ry = 490;

        // 1. Borde exterior de madera / piedra tallada con veta detallada
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, 0, false);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();

        const woodGrad = ctx.createLinearGradient(0, 390, 0, h);
        woodGrad.addColorStop(0, tap.woodTop);
        woodGrad.addColorStop(0.35, tap.woodMid);
        woodGrad.addColorStop(1, tap.woodBottom);
        ctx.fillStyle = woodGrad;
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#05080a';
        ctx.stroke();

        // Vetas de madera / anillos concéntricos en el borde
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.lineWidth = 1.5;
        for (let rOff = 10; rOff <= 50; rOff += 14) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx - rOff, ry - rOff * 0.75, 0, Math.PI, 0, false);
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.ellipse(cx, cy, rx - 22, ry - 18, 0, Math.PI, 0, false);
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#05080a';
        ctx.stroke();

        // Posavasos / hendiduras con aro metálico
        const cupAngles = [-2.52, -2.28, -2.02, -1.78, -1.35, -1.08, -0.82, -0.58];
        cupAngles.forEach(ang => {
            const hx = cx + Math.cos(ang) * (rx - 40);
            const hy = cy + Math.sin(ang) * (ry - 32);
            ctx.fillStyle = '#0c1112';
            ctx.beginPath();
            ctx.ellipse(hx, hy, 22, 10, ang + Math.PI / 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = tap.accentLine;
            ctx.stroke();
        });

        // 2. Superficie del Tapiz (exclusiva por Nivel)
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx - 62, ry - 48, 0, Math.PI, 0, false);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();

        const feltGrad = ctx.createRadialGradient(cx, 535, 30, cx, 580, 740);
        feltGrad.addColorStop(0, tap.feltCenter);
        feltGrad.addColorStop(0.62, tap.feltMid);
        feltGrad.addColorStop(1, tap.feltEdge);
        ctx.fillStyle = feltGrad;
        ctx.fill();
        ctx.clip();

        // Patrón ornamental tejido sobre el tapiz según el Casino (1..5)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.065)';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
        ctx.lineWidth = 2;

        if (tap.patternType === 'crypt_waves') {
            // Nivel 1: Ondas del Río Tóxico y telarañas concéntricas
            for (let wy = 430; wy < 760; wy += 28) {
                ctx.beginPath();
                for (let wx = 40; wx < w; wx += 40) {
                    ctx.quadraticCurveTo(wx + 10, wy - 8, wx + 20, wy);
                    ctx.quadraticCurveTo(wx + 30, wy + 8, wx + 40, wy);
                }
                ctx.stroke();
            }
        } else if (tap.patternType === 'tavern_diamonds') {
            // Nivel 2: Entramado de rombos de taberna y crucetas
            const step = 46;
            for (let x = -h; x < w + h; x += step) {
                ctx.beginPath();
                ctx.moveTo(x, 400);
                ctx.lineTo(x + 400, 800);
                ctx.moveTo(x, 800);
                ctx.lineTo(x + 400, 400);
                ctx.stroke();
            }
        } else if (tap.patternType === 'circus_stripes') {
            // Nivel 3: Rayas radiales de carpa de circo convergiendo al centro
            for (let i = 0; i < 24; i++) {
                if (i % 2 === 0) {
                    const a1 = Math.PI + (i / 24) * Math.PI;
                    const a2 = Math.PI + ((i + 1) / 24) * Math.PI;
                    ctx.beginPath();
                    ctx.moveTo(cx, 505);
                    ctx.lineTo(cx + Math.cos(a1) * 900, 505 + Math.sin(a1) * 500);
                    ctx.lineTo(cx + Math.cos(a2) * 900, 505 + Math.sin(a2) * 500);
                    ctx.closePath();
                    ctx.fill();
                }
            }
        } else if (tap.patternType === 'convoy_flames') {
            // Nivel 4: Huellas de neumáticos y anillos de fuego
            for (let r = 80; r < 760; r += 55) {
                ctx.setLineDash([16, 10]);
                ctx.beginPath();
                ctx.ellipse(cx, 505, r * 1.3, r * 0.55, 0, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.setLineDash([]);
        } else if (tap.patternType === 'cathedral_rose') {
            // Nivel 5: Rosetón gótico imperial de la Catedral
            for (let r = 60; r < 720; r += 65) {
                ctx.beginPath();
                ctx.ellipse(cx, 505, r * 1.35, r * 0.6, 0, 0, Math.PI * 2);
                ctx.stroke();
            }
            for (let i = 0; i < 16; i++) {
                const a = (i / 16) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(cx, 505);
                ctx.lineTo(cx + Math.cos(a) * 850, 505 + Math.sin(a) * 450);
                ctx.stroke();
            }
        }

        ctx.restore();

        // Contorno negro de tinta del paño
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx - 62, ry - 48, 0, Math.PI, 0, false);
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = '#05080a';
        ctx.stroke();

        // 3. Línea de arco de acento interior sobre el tapiz
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx - 94, ry - 70, 0, Math.PI * 1.08, -0.08 * Math.PI, false);
        ctx.lineWidth = 4;
        ctx.strokeStyle = tap.accentLine;
        ctx.stroke();

        // 4. Círculo central de apuestas con emblema del Casino
        ctx.fillStyle = 'rgba(0, 0, 0, 0.18)';
        ctx.beginPath();
        ctx.ellipse(cx, 505, 184, 55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = tap.accentLine;
        ctx.stroke();

        // Segundo anillo interior fino y título del tapiz
        ctx.beginPath();
        ctx.ellipse(cx, 505, 170, 47, 0, 0, Math.PI * 2);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = tap.accentLine;
        ctx.stroke();

        ctx.fillStyle = tap.accentLine;
        ctx.globalAlpha = 0.55;
        ctx.font = '900 13px Cinzel, serif';
        ctx.textAlign = 'center';
        ctx.fillText(tap.emblemLabel, cx, 474);
        ctx.globalAlpha = 1;

        // 5. Pilas decorativas de fichas detalladas sobre el paño
        const drawDetailedChipStack = (sx, sy, count, fillCol, rimCol) => {
            for (let i = 0; i < count; i++) {
                const cyPos = sy - i * 5;
                ctx.fillStyle = fillCol;
                ctx.beginPath();
                ctx.ellipse(sx, cyPos, 18, 9, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.lineWidth = 2;
                ctx.strokeStyle = '#05080a';
                ctx.stroke();
                ctx.fillStyle = rimCol;
                ctx.beginPath();
                ctx.ellipse(sx, cyPos, 11, 5, 0, 0, Math.PI * 2);
                ctx.fill();
            }
        };
        drawDetailedChipStack(158, 492, 5, '#84cc16', '#d9f99d');
        drawDetailedChipStack(194, 500, 3, '#ea580c', '#fed7aa');
        drawDetailedChipStack(805, 456, 3, '#ea580c', '#fed7aa');
        drawDetailedChipStack(842, 452, 6, '#2d6a5b', '#a7f3d0');
        drawDetailedChipStack(1188, 516, 2, '#7e22ce', '#e9d5ff');
        drawDetailedChipStack(1224, 512, 6, '#e63946', '#fecdd3');

        // 6. Mazos de cartas detallados en perspectiva sobre la mesa
        const drawTableDeck = (dx, dy, angleDeg) => {
            ctx.save();
            ctx.translate(dx, dy);
            ctx.rotate((angleDeg * Math.PI) / 180);
            ctx.fillStyle = '#cbd5e1';
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(-48, -26, 96, 62, 6);
            ctx.fill();
            ctx.stroke();

            // Líneas de pliegos de cartas en el canto del mazo
            ctx.lineWidth = 1;
            for (let ly = 22; ly <= 32; ly += 3) {
                ctx.beginPath();
                ctx.moveTo(-42, ly);
                ctx.lineTo(42, ly);
                ctx.stroke();
            }

            ctx.fillStyle = '#f1faee';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(-48, -36, 96, 56, 6);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = tap.feltMid;
            ctx.fillRect(-40, -30, 80, 44);
            ctx.strokeStyle = tap.accentLine;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(-36, -26, 72, 36);
            ctx.restore();
        };
        drawTableDeck(455, 458, -18);
        drawTableDeck(458, 608, 22);

        ctx.restore();
        scene.textures.addCanvas(key, canvas);
    }

    // 3.3 Reflectores del techo con trama halftone
    static generateSpotlight(scene) {
        const key = 'table_spotlight';
        if (scene.textures.exists(key)) return;

        const w = 300;
        const h = 320;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        const grad = ctx.createRadialGradient(w / 2, 24, 10, w / 2, 130, 170);
        grad.addColorStop(0, 'rgba(163, 230, 53, 0.42)');
        grad.addColorStop(0.55, 'rgba(100, 223, 223, 0.16)');
        grad.addColorStop(1, 'rgba(100, 223, 223, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(w / 2 - 48, 22);
        ctx.lineTo(w / 2 + 48, 22);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(163, 230, 53, 0.2)';
        for (let y = 34; y < 225; y += 8) {
            const spread = ((y - 20) / 200) * 125;
            for (let x = w / 2 - spread; x <= w / 2 + spread; x += 8) {
                const r = Math.max(0.6, 2.3 * (1 - y / 245));
                ctx.beginPath();
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        ctx.fillStyle = '#3a5a5e';
        ctx.strokeStyle = '#05080a';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.ellipse(w / 2, 18, 52, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#d9f99d';
        ctx.beginPath();
        ctx.ellipse(w / 2, 21, 44, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        scene.textures.addCanvas(key, canvas);
    }

    // 3.4 Don Putrefacto Articulado con Alto Detalle Anatómico y Achurado de Cómic
    static generateArticulatedDealer(scene) {
        // A. TORSO DETALLADO: Esternón, 5 pares de costillas sombreadas, clavículas, pelaje con mechones y corbata
        if (!scene.textures.exists('dealer_rig_torso')) {
            const w = 460;
            const h = 270;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            const cx = w / 2;

            // Capa/abrigo exterior con pliegues de tinta
            const coatGrad = ctx.createLinearGradient(0, 40, 0, h);
            coatGrad.addColorStop(0, '#182428');
            coatGrad.addColorStop(1, '#090e10');
            ctx.fillStyle = coatGrad;
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.moveTo(cx - 196, h);
            ctx.quadraticCurveTo(cx - 150, 68, cx - 84, 38);
            ctx.lineTo(cx + 84, 38);
            ctx.quadraticCurveTo(cx + 150, 68, cx + 196, h);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Pliegues de las mangas
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(cx - 135, 130);
            ctx.lineTo(cx - 165, 225);
            ctx.moveTo(cx + 135, 130);
            ctx.lineTo(cx + 165, 225);
            ctx.stroke();

            // Cavidad torácica oscura
            ctx.fillStyle = '#05080a';
            ctx.beginPath();
            ctx.ellipse(cx, 155, 68, 92, 0, 0, Math.PI * 2);
            ctx.fill();

            // Columna vertebral y esternón
            ctx.fillStyle = '#529b7a';
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.roundRect(cx - 11, 78, 22, 138, 6);
            ctx.fill();
            ctx.stroke();

            // Clavículas superiores
            ctx.fillStyle = '#80ed99';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cx - 6, 82);
            ctx.quadraticCurveTo(cx - 35, 72, cx - 58, 86);
            ctx.quadraticCurveTo(cx - 35, 84, cx - 6, 92);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx + 6, 82);
            ctx.quadraticCurveTo(cx + 35, 72, cx + 58, 86);
            ctx.quadraticCurveTo(cx + 35, 84, cx + 6, 92);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // 5 pares de costillas anatómicas curvas con sombreado
            for (let r = 0; r < 5; r++) {
                const ry = 102 + r * 22;
                const rw = 54 - r * 5;
                ctx.fillStyle = '#74c69d';
                ctx.beginPath();
                ctx.roundRect(cx - rw, ry, rw - 6, 12, 6);
                ctx.fill();
                ctx.stroke();

                ctx.beginPath();
                ctx.roundRect(cx + 6, ry, rw - 6, 12, 6);
                ctx.fill();
                ctx.stroke();
            }

            // Corbata dorada con nudo y achurado
            const tieGrad = ctx.createLinearGradient(cx, 80, cx, 200);
            tieGrad.addColorStop(0, '#fde047');
            tieGrad.addColorStop(1, '#ca8a04');
            ctx.fillStyle = tieGrad;
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cx - 13, 82);
            ctx.lineTo(cx + 13, 82);
            ctx.lineTo(cx + 8, 102);
            ctx.lineTo(cx + 15, 175);
            ctx.lineTo(cx, 198);
            ctx.lineTo(cx - 15, 175);
            ctx.lineTo(cx - 8, 102);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx - 8, 102);
            ctx.lineTo(cx + 8, 102);
            ctx.moveTo(cx - 10, 130);
            ctx.lineTo(cx + 10, 140);
            ctx.moveTo(cx - 12, 152);
            ctx.lineTo(cx + 12, 162);
            ctx.stroke();

            // Cuello de pelaje verde con doble capa de mechones detallados
            const drawFurSide = (dir) => {
                ctx.save();
                ctx.translate(cx, 0);
                ctx.scale(dir, 1);

                // Capa base del pelaje
                ctx.fillStyle = '#4a6b4e';
                ctx.strokeStyle = '#05080a';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(-42, 32);
                ctx.lineTo(-118, 20);
                ctx.lineTo(-158, 58);
                ctx.lineTo(-132, 70);
                ctx.lineTo(-164, 112);
                ctx.lineTo(-125, 122);
                ctx.lineTo(-144, 168);
                ctx.lineTo(-94, 176);
                ctx.lineTo(-64, 232);
                ctx.lineTo(-32, 140);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Capa superior de mechones iluminados
                ctx.fillStyle = '#6b946a';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(-46, 40);
                ctx.lineTo(-105, 34);
                ctx.lineTo(-134, 62);
                ctx.lineTo(-112, 72);
                ctx.lineTo(-136, 106);
                ctx.lineTo(-102, 114);
                ctx.lineTo(-116, 150);
                ctx.lineTo(-76, 156);
                ctx.lineTo(-56, 195);
                ctx.lineTo(-38, 125);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Trazos de pelo interior
                ctx.beginPath();
                ctx.moveTo(-75, 58);
                ctx.lineTo(-92, 68);
                ctx.moveTo(-82, 95);
                ctx.lineTo(-102, 104);
                ctx.moveTo(-68, 132);
                ctx.lineTo(-85, 144);
                ctx.stroke();

                ctx.restore();
            };
            drawFurSide(1);
            drawFurSide(-1);

            scene.textures.addCanvas('dealer_rig_torso', canvas);
        }

        // B. MANDÍBULA INFERIOR DETALLADA (mentón, foramen mentoniano y raíces dentales)
        if (!scene.textures.exists('dealer_rig_jaw')) {
            const w = 116;
            const h = 80;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            const cx = w / 2;

            const jawGrad = ctx.createLinearGradient(0, 8, 0, 68);
            jawGrad.addColorStop(0, '#74c69d');
            jawGrad.addColorStop(1, '#40916c');
            ctx.fillStyle = jawGrad;
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx - 35, 8);
            ctx.lineTo(cx - 38, 36);
            ctx.quadraticCurveTo(cx - 32, 64, cx, 68);
            ctx.quadraticCurveTo(cx + 32, 64, cx + 38, 36);
            ctx.lineTo(cx + 35, 8);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Líneas de achurado en el mentón
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(cx - 18, 44, 2, 0, Math.PI * 2);
            ctx.arc(cx + 18, 44, 2, 0, Math.PI * 2);
            ctx.moveTo(cx - 10, 54);
            ctx.quadraticCurveTo(cx, 50, cx + 10, 54);
            ctx.stroke();

            // Dientes inferiores esculpidos individualmente
            ctx.fillStyle = '#fef9c3';
            ctx.lineWidth = 2.2;
            for (let i = -3; i <= 2; i++) {
                ctx.beginPath();
                ctx.roundRect(cx + i * 8.5, 6, 8, 15, 3);
                ctx.fill();
                ctx.stroke();
            }

            scene.textures.addCanvas('dealer_rig_jaw', canvas);
        }

        // C. CRÁNEO SUPERIOR DETALLADO (arcos cigomáticos, suturas, ceño y dientes superiores)
        if (!scene.textures.exists('dealer_rig_skull')) {
            const w = 160;
            const h = 136;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            const cx = w / 2;

            const skullGrad = ctx.createRadialGradient(cx, 48, 8, cx, 64, 65);
            skullGrad.addColorStop(0, '#95d5b2');
            skullGrad.addColorStop(0.7, '#74c69d');
            skullGrad.addColorStop(1, '#40916c');

            ctx.fillStyle = skullGrad;
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(cx, 54, 50, Math.PI, 0, false);
            // Pómulos (arcos cigomáticos)
            ctx.lineTo(cx + 54, 74);
            ctx.lineTo(cx + 46, 92);
            ctx.lineTo(cx + 34, 96);
            ctx.lineTo(cx + 33, 114);
            ctx.lineTo(cx - 33, 114);
            ctx.lineTo(cx - 34, 96);
            ctx.lineTo(cx - 46, 92);
            ctx.lineTo(cx - 54, 74);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Sutura craneal y arrugas del ceño
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cx - 32, 50);
            ctx.quadraticCurveTo(cx - 18, 56, cx - 6, 52);
            ctx.moveTo(cx + 32, 50);
            ctx.quadraticCurveTo(cx + 18, 56, cx + 6, 52);
            ctx.moveTo(cx - 38, 82);
            ctx.lineTo(cx - 26, 90);
            ctx.moveTo(cx + 38, 82);
            ctx.lineTo(cx + 26, 90);
            ctx.stroke();

            // Cuencas oculares profundas con bisel óseo
            ctx.fillStyle = '#05080a';
            ctx.beginPath();
            ctx.ellipse(cx - 20, 68, 16, 13.5, 0.14, 0, Math.PI * 2);
            ctx.ellipse(cx + 20, 68, 16, 13.5, -0.14, 0, Math.PI * 2);
            ctx.fill();

            // Cavidad nasal con tabique
            ctx.beginPath();
            ctx.moveTo(cx, 75);
            ctx.lineTo(cx - 8, 95);
            ctx.lineTo(cx, 92);
            ctx.lineTo(cx + 8, 95);
            ctx.closePath();
            ctx.fill();

            // Dientes superiores esculpidos con raíces
            ctx.fillStyle = '#fef9c3';
            ctx.lineWidth = 2.2;
            for (let i = -3; i <= 2; i++) {
                ctx.beginPath();
                ctx.roundRect(cx + i * 8.5, 102, 8, 16, 3);
                ctx.fill();
                ctx.stroke();
            }

            scene.textures.addCanvas('dealer_rig_skull', canvas);
        }

        // D. SOMBRERO Y PLUMA ROJA DETALLADA (con raquis y barbas en la pluma)
        if (!scene.textures.exists('dealer_rig_hat')) {
            const w = 320;
            const h = 156;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            const cx = w / 2 + 14;

            // Pluma roja con degradado, muescas y nervadura central
            const plumeGrad = ctx.createLinearGradient(cx - 160, 20, cx - 40, 95);
            plumeGrad.addColorStop(0, '#dc2626');
            plumeGrad.addColorStop(1, '#7f1d1d');
            ctx.fillStyle = plumeGrad;
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx - 46, 86);
            ctx.quadraticCurveTo(cx - 82, 22, cx - 125, 26);
            ctx.lineTo(cx - 118, 36);
            ctx.quadraticCurveTo(cx - 148, 42, cx - 162, 72);
            ctx.quadraticCurveTo(cx - 118, 60, cx - 54, 96);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Raquis (nervio central de la pluma)
            ctx.strokeStyle = '#fca5a5';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cx - 50, 90);
            ctx.quadraticCurveTo(cx - 102, 44, cx - 152, 64);
            ctx.stroke();

            // Copa del sombrero con hendidura central
            const hatGrad = ctx.createLinearGradient(cx - 55, 25, cx + 55, 98);
            hatGrad.addColorStop(0, '#384246');
            hatGrad.addColorStop(1, '#1c2224');
            ctx.fillStyle = hatGrad;
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx - 54, 98);
            ctx.lineTo(cx - 43, 34);
            ctx.quadraticCurveTo(cx, 42, cx + 45, 34);
            ctx.lineTo(cx + 56, 98);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Cinta carmesí con hebilla de oro
            ctx.fillStyle = '#7f1d1d';
            ctx.fillRect(cx - 52, 76, 104, 18);
            ctx.strokeRect(cx - 52, 76, 104, 18);
            ctx.fillStyle = '#facc15';
            ctx.fillRect(cx - 54, 72, 10, 23);
            ctx.strokeRect(cx - 54, 72, 10, 23);

            // Ala ancha del sombrero con achurado inferior
            ctx.fillStyle = '#2b3438';
            ctx.beginPath();
            ctx.ellipse(cx, 102, 132, 24, 0.04, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#151a1c';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(cx, 104, 118, 17, 0.04, 0, Math.PI);
            ctx.stroke();

            scene.textures.addCanvas('dealer_rig_hat', canvas);
        }

        // E. MANO ESQUELÉTICA DERECHA CON FALANGES Y NUDILLOS ARTICULADOS
        if (!scene.textures.exists('dealer_rig_hand_right')) {
            const w = 185;
            const h = 185;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');

            ctx.fillStyle = '#74c69d';
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 3.5;

            // Radio y cúbito
            ctx.beginPath();
            ctx.roundRect(22, 12, 17, 84, 8);
            ctx.roundRect(42, 8, 17, 84, 8);
            ctx.fill();
            ctx.stroke();

            // Doble brazalete de oro grabado
            ctx.fillStyle = '#eab308';
            ctx.beginPath();
            ctx.ellipse(52, 88, 27, 9, -0.32, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.ellipse(55, 96, 27, 9, -0.32, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Metacarpos y falanges con nudillos marcados
            const fingers = [
                [{ x: 46, y: 102 }, { x: 42, y: 124 }, { x: 38, y: 146 }],
                [{ x: 56, y: 104 }, { x: 60, y: 134 }, { x: 64, y: 164 }],
                [{ x: 68, y: 102 }, { x: 76, y: 132 }, { x: 84, y: 160 }],
                [{ x: 78, y: 98 }, { x: 92, y: 124 }, { x: 104, y: 148 }]
            ];
            fingers.forEach(pts => {
                ctx.beginPath();
                ctx.moveTo(pts[0].x, pts[0].y);
                ctx.lineTo(pts[1].x, pts[1].y);
                ctx.lineTo(pts[2].x, pts[2].y);
                ctx.lineWidth = 10.5;
                ctx.strokeStyle = '#05080a';
                ctx.lineCap = 'round';
                ctx.stroke();

                ctx.lineWidth = 6;
                ctx.strokeStyle = '#74c69d';
                ctx.stroke();

                // Nudillos
                ctx.fillStyle = '#95d5b2';
                ctx.beginPath();
                ctx.arc(pts[1].x, pts[1].y, 4, 0, Math.PI * 2);
                ctx.fill();
            });

            scene.textures.addCanvas('dealer_rig_hand_right', canvas);
        }

        // F. MANO ESQUELÉTICA IZQUIERDA APOYADA SOBRE CARTA
        if (!scene.textures.exists('dealer_rig_hand_left')) {
            const w = 185;
            const h = 185;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');

            ctx.save();
            ctx.translate(74, 118);
            ctx.rotate(0.22);
            ctx.fillStyle = '#f1faee';
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(-36, -26, 72, 52, 6);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#2d6a5b';
            ctx.fillRect(-30, -20, 60, 40);
            ctx.restore();

            ctx.fillStyle = '#74c69d';
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.roundRect(115, 12, 17, 78, 8);
            ctx.roundRect(134, 16, 17, 78, 8);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.ellipse(122, 86, 27, 9, 0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            const fingers = [
                [{ x: 112, y: 92 }, { x: 94, y: 112 }, { x: 78, y: 132 }],
                [{ x: 122, y: 96 }, { x: 108, y: 118 }, { x: 94, y: 140 }],
                [{ x: 132, y: 96 }, { x: 122, y: 118 }, { x: 112, y: 138 }]
            ];
            fingers.forEach(pts => {
                ctx.beginPath();
                ctx.moveTo(pts[0].x, pts[0].y);
                ctx.lineTo(pts[1].x, pts[1].y);
                ctx.lineTo(pts[2].x, pts[2].y);
                ctx.lineWidth = 10.5;
                ctx.strokeStyle = '#05080a';
                ctx.lineCap = 'round';
                ctx.stroke();

                ctx.lineWidth = 6;
                ctx.strokeStyle = '#74c69d';
                ctx.stroke();

                ctx.fillStyle = '#95d5b2';
                ctx.beginPath();
                ctx.arc(pts[1].x, pts[1].y, 4, 0, Math.PI * 2);
                ctx.fill();
            });

            scene.textures.addCanvas('dealer_rig_hand_left', canvas);
        }
    }

    // 3.5 Bandeja de Piedra de 5 Ranuras ($5, $25, $50, $100, $500), Libro "REGLAS" y Zapato
    static generateTableInteractiveProps(scene) {
        // 1. BANDEJA DE PIEDRA DE 5 COLUMNAS ($5, $25, $50, $100, $500)
        if (!scene.textures.exists('prop_stone_chip_tray_5')) {
            const w = 445;
            const h = 270;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');

            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4.5;

            // Bloque de piedra tallada con grietas y textura
            const stoneGrad = ctx.createLinearGradient(0, 20, 0, 260);
            stoneGrad.addColorStop(0, '#465a5e');
            stoneGrad.addColorStop(0.6, '#334245');
            stoneGrad.addColorStop(1, '#1e282a');
            ctx.fillStyle = stoneGrad;
            ctx.beginPath();
            ctx.moveTo(32, 22);
            ctx.lineTo(432, 22);
            ctx.lineTo(408, 182);
            ctx.lineTo(392, 258);
            ctx.lineTo(8, 258);
            ctx.lineTo(12, 182);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // 5 Compartimentos para $5, $25, $50, $100 y $500
            const slotConfigs = [
                { sx: 36, mainCol: '#e63946', topCol: '#fda4af' },  // $5
                { sx: 112, mainCol: '#84cc16', topCol: '#d9f99d' }, // $25
                { sx: 188, mainCol: '#ea580c', topCol: '#fed7aa' }, // $50
                { sx: 264, mainCol: '#0284c7', topCol: '#7dd3fc' }, // $100
                { sx: 340, mainCol: '#7e22ce', topCol: '#e9d5ff' }  // $500
            ];

            slotConfigs.forEach((sc) => {
                ctx.fillStyle = '#141d1f';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.moveTo(sc.sx, 32);
                ctx.lineTo(sc.sx + 66, 32);
                ctx.lineTo(sc.sx + 52, 166);
                ctx.lineTo(sc.sx - 14, 166);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();

                // Pilas de fichas detalladas con franjas dentro de cada compartimento
                const drawStack = (cx, bottomY, count) => {
                    for (let i = 0; i < count; i++) {
                        const y = bottomY - i * 7.5;
                        ctx.fillStyle = i === count - 1 ? sc.topCol : sc.mainCol;
                        ctx.beginPath();
                        ctx.ellipse(cx, y, 23, 11, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.lineWidth = 2;
                        ctx.strokeStyle = '#05080a';
                        ctx.stroke();

                        if (i === count - 1) {
                            ctx.fillStyle = sc.mainCol;
                            ctx.beginPath();
                            ctx.ellipse(cx, y, 14, 6.5, 0, 0, Math.PI * 2);
                            ctx.fill();
                        }
                    }
                };
                drawStack(sc.sx + 29, 98, 8);
                drawStack(sc.sx + 20, 148, 6);
            });

            // Frente inferior de piedra con 5 ventanillas y 5 pantallas digitales [0][0][0][0][0]
            ctx.fillStyle = '#29373a';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(12, 175);
            ctx.lineTo(408, 175);
            ctx.lineTo(392, 258);
            ctx.lineTo(8, 258);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            const counterX = [46, 122, 198, 274, 350];
            counterX.forEach((dx, idx) => {
                ctx.fillStyle = '#11181a';
                ctx.lineWidth = 2.5;
                ctx.fillRect(dx - 22, 184, 50, 20);
                ctx.strokeRect(dx - 22, 184, 50, 20);

                // Moneda asomando en la ventanilla
                ctx.fillStyle = slotConfigs[idx].mainCol;
                ctx.beginPath();
                ctx.arc(dx + 3, 196, 8, Math.PI, 0);
                ctx.fill();

                // Pantalla digital inferior
                ctx.fillStyle = '#070f11';
                ctx.beginPath();
                ctx.roundRect(dx - 22, 216, 48, 30, 5);
                ctx.fill();
                ctx.stroke();
            });

            scene.textures.addCanvas('prop_stone_chip_tray_5', canvas);
        }

        // 2. LIBRO DE "REGLAS" CON CALAVERA DETALLADA
        if (!scene.textures.exists('prop_book_reglas')) {
            const w = 240;
            const h = 220;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');

            ctx.save();
            ctx.translate(120, 110);
            ctx.rotate(-0.08);

            ctx.fillStyle = '#cbd5e1';
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(-86, -78, 172, 168, 10);
            ctx.fill();
            ctx.stroke();

            ctx.lineWidth = 2;
            for (let py = 62; py <= 84; py += 4) {
                ctx.beginPath();
                ctx.moveTo(-72, py);
                ctx.lineTo(78, py);
                ctx.stroke();
            }

            const coverGrad = ctx.createLinearGradient(-88, -92, 82, 60);
            coverGrad.addColorStop(0, '#2d5752');
            coverGrad.addColorStop(1, '#183330');
            ctx.fillStyle = coverGrad;
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.roundRect(-88, -92, 170, 152, 10);
            ctx.fill();
            ctx.stroke();

            // Lomo con nervios de encuadernación
            ctx.fillStyle = '#122624';
            ctx.fillRect(-88, -92, 22, 152);
            ctx.strokeRect(-88, -92, 22, 152);
            for (let by = -65; by <= 35; by += 32) {
                ctx.fillStyle = '#d4af37';
                ctx.fillRect(-88, by, 22, 5);
            }

            // Marco interior grabado en la tapa
            ctx.strokeStyle = 'rgba(163, 230, 53, 0.35)';
            ctx.lineWidth = 2;
            ctx.strokeRect(-58, -80, 130, 128);

            ctx.fillStyle = '#a3e635';
            ctx.font = '900 28px Luckiest Guy, cursive';
            ctx.textAlign = 'center';
            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 5;
            ctx.strokeText('REGLAS', 6, -50);
            ctx.fillText('REGLAS', 6, -50);

            // Calavera detallada en la portada
            ctx.fillStyle = '#f1f5f9';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(6, -6, 30, Math.PI, 0, false);
            ctx.lineTo(35, 14);
            ctx.lineTo(22, 24);
            ctx.lineTo(20, 40);
            ctx.lineTo(-8, 40);
            ctx.lineTo(-10, 24);
            ctx.lineTo(-24, 14);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#05080a';
            ctx.beginPath();
            ctx.arc(-5, -1, 8, 0, Math.PI * 2);
            ctx.arc(17, -1, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(6, 9);
            ctx.lineTo(2, 19);
            ctx.lineTo(10, 19);
            ctx.closePath();
            ctx.fill();

            for (let tx = -4; tx <= 14; tx += 6) {
                ctx.beginPath();
                ctx.moveTo(tx, 28);
                ctx.lineTo(tx, 40);
                ctx.stroke();
            }

            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(-54, 46, 5, 0, Math.PI * 2);
            ctx.arc(68, 46, 5, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
            scene.textures.addCanvas('prop_book_reglas', canvas);
        }

        // 3. ZAPATO DISPENSADOR DE CARTAS
        if (!scene.textures.exists('prop_card_shoe')) {
            const w = 160;
            const h = 130;
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');

            ctx.strokeStyle = '#05080a';
            ctx.lineWidth = 4;

            ctx.fillStyle = '#283638';
            ctx.beginPath();
            ctx.moveTo(58, 12);
            ctx.lineTo(148, 32);
            ctx.lineTo(142, 72);
            ctx.lineTo(66, 118);
            ctx.lineTo(12, 92);
            ctx.lineTo(16, 62);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#475569';
            ctx.beginPath();
            ctx.moveTo(58, 26);
            ctx.lineTo(118, 42);
            ctx.lineTo(66, 96);
            ctx.lineTo(22, 76);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f1faee';
            ctx.beginPath();
            ctx.arc(46, 76, 14, 0, Math.PI * 2);
            ctx.fill();

            scene.textures.addCanvas('prop_card_shoe', canvas);
        }
    }

    static generateCard(scene, suit, value) {
        const width = 104;
        const height = 146;
        const key = `card_${suit}_${value}`;
        if (scene.textures.exists(key)) return;

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#f3ead8';
        ctx.strokeStyle = '#05080a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(2, 2, width - 4, height - 4, 10);
        ctx.fill();
        ctx.stroke();

        const isRed = (suit === 'H' || suit === 'D');
        const color = isRed ? '#d62828' : '#0f172a';
        const suitSymbols = { 'S': '♠', 'H': '♥', 'D': '♦', 'C': '♣' };
        const symbol = suitSymbols[suit];

        ctx.fillStyle = color;
        ctx.font = '900 18px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(value, 18, 25);
        ctx.font = '16px Outfit, sans-serif';
        ctx.fillText(symbol, 18, 41);

        ctx.save();
        ctx.translate(width - 18, height - 25);
        ctx.rotate(Math.PI);
        ctx.font = '900 18px Outfit, sans-serif';
        ctx.fillText(value, 0, -4);
        ctx.font = '16px Outfit, sans-serif';
        ctx.fillText(symbol, 0, 12);
        ctx.restore();

        const cx = width / 2;
        const cy = height / 2;

        if (['J', 'Q', 'K'].includes(value)) {
            ctx.fillStyle = isRed ? 'rgba(214, 40, 40, 0.12)' : 'rgba(15, 23, 42, 0.1)';
            ctx.fillRect(24, 34, width - 48, height - 68);
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.strokeRect(24, 34, width - 48, height - 68);

            ctx.fillStyle = color;
            ctx.font = '900 34px Cinzel, serif';
            ctx.textBaseline = 'middle';
            ctx.fillText(value, cx, cy - 6);
            ctx.font = '22px Outfit, sans-serif';
            ctx.fillText('💀' + symbol, cx, cy + 20);
        } else if (value === 'A') {
            ctx.font = '50px Outfit, sans-serif';
            ctx.textBaseline = 'middle';
            ctx.fillText(symbol, cx, cy);
        } else {
            ctx.font = '26px Outfit, sans-serif';
            ctx.textBaseline = 'middle';
            const num = parseInt(value, 10);
            if (num <= 3) {
                for (let i = 0; i < num; i++) {
                    ctx.fillText(symbol, cx, cy + (i - (num - 1) / 2) * 32);
                }
            } else {
                ctx.fillText(symbol, cx - 16, cy - 30);
                ctx.fillText(symbol, cx + 16, cy - 30);
                if (num % 2 === 1) ctx.fillText(symbol, cx, cy);
                ctx.fillText(symbol, cx - 16, cy + 30);
                ctx.fillText(symbol, cx + 16, cy + 30);
            }
        }

        scene.textures.addCanvas(key, canvas);
    }

    static generateCardBack(scene) {
        const key = 'card_back';
        if (scene.textures.exists(key)) return;

        const width = 104;
        const height = 146;
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#f1faee';
        ctx.strokeStyle = '#05080a';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(2, 2, width - 4, height - 4, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2d6a5b';
        ctx.fillRect(9, 9, width - 18, height - 18);
        ctx.strokeStyle = '#a3e635';
        ctx.lineWidth = 2;
        ctx.strokeRect(13, 13, width - 26, height - 26);

        ctx.font = '26px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('💀', width / 2, height / 2);

        scene.textures.addCanvas(key, canvas);
    }

    static generateChip(scene, val, baseColor, accentColor) {
        const key = `chip_${val}`;
        if (scene.textures.exists(key)) return;

        const size = 68;
        const r = size / 2;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        ctx.beginPath();
        ctx.arc(r, r, r - 3, 0, Math.PI * 2);
        ctx.fillStyle = baseColor;
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = '#05080a';
        ctx.stroke();

        // 8 muescas clásicas de ficha de casino
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI * 2) / 8;
            ctx.save();
            ctx.translate(r, r);
            ctx.rotate(ang);
            ctx.fillStyle = accentColor;
            ctx.fillRect(r - 9, -3.5, 6, 7);
            ctx.restore();
        }

        ctx.beginPath();
        ctx.arc(r, r, r - 11, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#05080a';
        ctx.stroke();

        ctx.fillStyle = '#05080a';
        ctx.font = '900 14px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`$${val}`, r, r);

        scene.textures.addCanvas(key, canvas);
    }

    static generateAll(scene) {
        const suits = ['S', 'H', 'D', 'C'];
        const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        for (const s of suits) {
            for (const v of values) {
                this.generateCard(scene, s, v);
            }
        }
        this.generateCardBack(scene);

        this.generateCasinoHallAndTable(scene);
        CASINO_LEVELS.forEach(lvl => this.generateForegroundTableForLevel(scene, lvl));
        this.generateSpotlight(scene);
        this.generateArticulatedDealer(scene);
        this.generateTableInteractiveProps(scene);

        // Las 5 denominaciones completas: $5, $25, $50, $100 y $500
        this.generateChip(scene, 5, '#e63946', '#fecdd3');
        this.generateChip(scene, 25, '#84cc16', '#d9f99d');
        this.generateChip(scene, 50, '#ea580c', '#fed7aa');
        this.generateChip(scene, 100, '#0284c7', '#bae6fd');
        this.generateChip(scene, 500, '#7e22ce', '#e9d5ff');
    }
}

window.AssetFactory = AssetFactory;

// ============================================================================
// 4. TRAZADO DE BRILLO EXACTO SOBRE EL CONTORNO DEL BOTÓN
// ============================================================================
function createExactBorderPolygonHitbox(scene, points, onClick, glowColor = 0x9ef01a, depth = 25) {
    const borderGlow = scene.add.graphics().setDepth(depth).setAlpha(0);
    borderGlow.setBlendMode(Phaser.BlendModes.ADD);

    borderGlow.lineStyle(5, glowColor, 0.35);
    borderGlow.strokePoints(points, true);
    borderGlow.lineStyle(2, 0xffffff, 0.85);
    borderGlow.strokePoints(points, true);

    const geomPoly = new Phaser.Geom.Polygon(points);
    const hitGraphics = scene.add.graphics().setDepth(depth + 1);
    hitGraphics.setInteractive(geomPoly, Phaser.Geom.Polygon.Contains);
    hitGraphics.input.cursor = 'pointer';

    hitGraphics.on('pointerover', () => {
        sounds.init();
        sounds.playStoneClack(1.15);
        scene.tweens.add({ targets: borderGlow, alpha: 1, duration: 90, ease: 'Linear' });
    });

    hitGraphics.on('pointerout', () => {
        scene.tweens.add({ targets: borderGlow, alpha: 0, duration: 110, ease: 'Linear' });
    });

    hitGraphics.on('pointerdown', () => {
        sounds.init();
        sounds.playStoneClack(0.9);
        borderGlow.setAlpha(1);
        scene.time.delayedCall(60, () => {
            if (onClick) onClick();
        });
    });

    return { borderGlow, hitGraphics };
}

function createExactCircleBorderHitbox(scene, cx, cy, r, onClick, glowColor = 0x9ef01a, depth = 25) {
    const borderGlow = scene.add.graphics().setDepth(depth).setAlpha(0);
    borderGlow.setBlendMode(Phaser.BlendModes.ADD);

    borderGlow.lineStyle(5, glowColor, 0.38);
    borderGlow.strokeCircle(cx, cy, r);
    borderGlow.lineStyle(2, 0xffffff, 0.85);
    borderGlow.strokeCircle(cx, cy, r);

    const geomCircle = new Phaser.Geom.Circle(cx, cy, r);
    const hitGraphics = scene.add.graphics().setDepth(depth + 1);
    hitGraphics.setInteractive(geomCircle, Phaser.Geom.Circle.Contains);
    hitGraphics.input.cursor = 'pointer';

    hitGraphics.on('pointerover', () => {
        sounds.init();
        sounds.playStoneClack(1.15);
        borderGlow.setAlpha(1);
    });

    hitGraphics.on('pointerout', () => {
        borderGlow.setAlpha(0);
    });

    hitGraphics.on('pointerdown', () => {
        sounds.init();
        sounds.playStoneClack(0.9);
        if (onClick) onClick();
    });

    return { borderGlow, hitGraphics };
}

function applyExactContainerBorderGlow(scene, container, w, h, radius, onClick, glowColor = 0x9ef01a) {
    const borderGlow = scene.add.graphics();
    borderGlow.setBlendMode(Phaser.BlendModes.ADD);
    borderGlow.lineStyle(4, glowColor, 0.45);
    borderGlow.strokeRoundedRect(-w / 2, -h / 2, w, h, radius);
    borderGlow.lineStyle(1.8, 0xffffff, 0.9);
    borderGlow.strokeRoundedRect(-w / 2, -h / 2, w, h, radius);
    borderGlow.setAlpha(0);

    container.add(borderGlow);
    container.setInteractive({ cursor: 'pointer' });

    container.on('pointerover', () => {
        sounds.init();
        sounds.playStoneClack(1.15);
        borderGlow.setAlpha(1);
    });

    container.on('pointerout', () => {
        borderGlow.setAlpha(0);
    });

    container.on('pointerdown', () => {
        sounds.init();
        sounds.playStoneClack(0.9);
        if (onClick) onClick();
    });
}

// ============================================================================
// 5. ESCENA DE CARGA (PÁGINA 2 DEL PDF: "CARGANDO...")
// ============================================================================
class BootLoadingScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootLoadingScene' });
    }

    init(data) {
        this.targetScene = (data && data.targetScene) ? data.targetScene : 'MainMenuScene';
        this.targetData = (data && data.targetData) ? data.targetData : {};
        this.isQuickTransition = Boolean(data && data.quick);
    }

    preload() {
        const assetBase = window.RIP_ASSET_BASE || 'assets/';
        const assets = [
            ['screen_inicio', `${assetBase}screen_inicio.png`],
            ['screen_cargando', `${assetBase}screen_cargando.png`],
            ['screen_pausa', `${assetBase}screen_pausa.png`],
            ['screen_opciones', `${assetBase}screen_opciones.png`],
            ['screen_mapa', `${assetBase}screen_mapa.png`],
            ['screen_victoria_only', `${assetBase}screen_victoria_only.png`],
            ['screen_derrota_only', `${assetBase}screen_derrota_only.png`],
            ['screen_desarrollo', `${assetBase}screen_desarrollo.png`],
            ['skull_knob', `${assetBase}skull_knob.png`],
            ['story_1', `${assetBase}story_1.png`],
            ['story_2', `${assetBase}story_2.png`],
            ['story_3', `${assetBase}story_3.png`],
            ['story_4', `${assetBase}story_4.png`],
            ['story_5', `${assetBase}story_5.png`]
        ];

        assets.forEach(([key, path]) => {
            if (!this.textures.exists(key)) {
                this.load.image(key, path);
            }
        });

        AssetFactory.generateAll(this);
    }

    create() {
        this.cameras.main.setBackgroundColor('#000000');

        this.add.image(1360, 755, 'screen_cargando')
            .setOrigin(1, 1)
            .setScale(0.76);

        const loadingTxt = this.add.text(1225, 472, 'CARGANDO...', {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '26px',
            fontWeight: '800',
            color: '#d8e2dc',
            letterSpacing: 3
        }).setOrigin(0.5);

        this.tweens.add({
            targets: loadingTxt,
            alpha: { from: 0.55, to: 1 },
            duration: 450,
            yoyo: true,
            repeat: -1
        });

        const waitMs = this.isQuickTransition ? 420 : 800;
        this.time.delayedCall(waitMs, () => {
            this.scene.start(this.targetScene, this.targetData);
        });
    }
}

// ============================================================================
// 6. ESCENA DE INICIO / MENÚ PRINCIPAL (PÁGINA 1: BORDES EXACTOS EN LÁPIDA)
// ============================================================================
class MainMenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MainMenuScene' });
    }

    create() {
        this.input.once('pointerdown', () => sounds.init());
        this.add.image(688, 384, 'screen_inicio');

        const polyAventura = [
            { x: 832, y: 217 }, { x: 1160, y: 232 }, { x: 1172, y: 244 }, { x: 1170, y: 324 },
            { x: 1156, y: 335 }, { x: 828, y: 318 }, { x: 818, y: 308 }, { x: 820, y: 226 }
        ];
        createExactBorderPolygonHitbox(this, polyAventura, () => {
            if (!window.GameState.hasSeenBlockCinematic) {
                window.GameState.hasSeenBlockCinematic = true;
                this.scene.start('BootLoadingScene', { targetScene: 'BlockCinematicScene', quick: true });
            } else {
                this.scene.start('BootLoadingScene', { targetScene: 'CasinoMapScene', quick: true });
            }
        }, 0x9ef01a);

        const polyPersonalizar = [
            { x: 838, y: 332 }, { x: 1150, y: 349 }, { x: 1161, y: 358 }, { x: 1159, y: 419 },
            { x: 1148, y: 428 }, { x: 838, y: 410 }, { x: 828, y: 402 }, { x: 830, y: 340 }
        ];
        createExactBorderPolygonHitbox(this, polyPersonalizar, () => {
            this.scene.start('BootLoadingScene', { targetScene: 'WorkInProgressScene', quick: true });
        }, 0xf97316);

        const polyAjustes = [
            { x: 838, y: 423 }, { x: 1135, y: 439 }, { x: 1148, y: 450 }, { x: 1145, y: 562 },
            { x: 1132, y: 573 }, { x: 836, y: 550 }, { x: 826, y: 538 }, { x: 828, y: 434 }
        ];
        createExactBorderPolygonHitbox(this, polyAjustes, () => {
            this.scene.launch('OptionsOverlayScene');
        }, 0xfde047);

        const polySalirChips = [
            { x: 1232, y: 604 }, { x: 1255, y: 592 }, { x: 1292, y: 592 }, { x: 1318, y: 604 },
            { x: 1330, y: 624 }, { x: 1330, y: 720 }, { x: 1315, y: 736 }, { x: 1285, y: 742 },
            { x: 1252, y: 740 }, { x: 1230, y: 726 }, { x: 1224, y: 622 }
        ];
        createExactBorderPolygonHitbox(this, polySalirChips, () => {
            this.scene.start('BootLoadingScene', { targetScene: 'BlockCinematicScene', quick: true });
        }, 0xf97316);
    }
}

// ============================================================================
// 7. CINEMÁTICA ESTILO THE WITCHER (1 PANTALLA COMPLETA POR STORY POINT)
// ============================================================================
class BlockCinematicScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BlockCinematicScene' });
    }

    create() {
        this.cameras.main.setBackgroundColor('#040709');
        this.currentStep = 0;
        this.typewriterEvent = null;

        this.storyPoints = [
            {
                chapter: 'CAPÍTULO I DE V  •  EL SILENCIO DE LOS MUERTOS',
                title: 'EL APOCALIPSIS PASÓ... ¿Y AHORA QUÉ?',
                bgKey: 'story_1',
                camFocus: { x: 688, y: 360, scaleFrom: 1.04, scaleTo: 1.11 },
                narration: '«Cuando cayó el último humano sobre la Tierra, el apocalipsis terminó. Toda la humanidad se había convertido en zombi... pero sin vivos que perseguir ni cerebros que cazar, la eternidad se volvió un abismo de aburrimiento.»'
            },
            {
                chapter: 'CAPÍTULO II DE V  •  EL VICIO DE LA ETERNIDAD',
                title: 'LA FIEBRE DE LAS APUESTAS POST-MORTEM',
                bgKey: 'story_2',
                camFocus: { x: 688, y: 350, scaleFrom: 1.04, scaleTo: 1.11 },
                narration: '«Sin saber qué hacer con sus cuerpos inmortales, las hordas buscaron refugio bajo las luces de los viejos casinos. Descubrieron que apostar fichas y billetes era el único escalofrío capaz de agitar un pecho sin latido.»'
            },
            {
                chapter: 'CAPÍTULO III DE V  •  EL LETARGO DE LAS LUCES',
                title: 'LA MÁQUINA DE FRUTAS EN HIBERNACIÓN',
                bgKey: 'story_3',
                camFocus: { x: 688, y: 360, scaleFrom: 1.04, scaleTo: 1.11 },
                narration: '«Intentaron jugar a las antiguas máquinas de frutas, pero fue inútil: sus veinticuatro luces parpadeantes provocaban cortocircuitos en sus cerebros podridos. Clausuradas bajo llave y cadenas, quedaron en hibernación indefinida.»'
            },
            {
                chapter: 'CAPÍTULO IV DE V  •  LA CORONA DEL VEINTIUNO',
                title: '¿POR QUÉ EL BLACKJACK ES EL REY? ¡CERO PENSAR!',
                bgKey: 'story_4',
                camFocus: { x: 688, y: 350, scaleFrom: 1.04, scaleTo: 1.11 },
                narration: '«En el póker se les desprendía la mandíbula al mentir y el ajedrez quemaba sus sesos secos. Por eso el Blackjack se coronó como el Rey absoluto: porque a los zombis no les gusta pensar. Solo sumar hasta 21, pedir o plantarse.»'
            },
            {
                chapter: 'CAPÍTULO V DE V  •  LA LEY DE LA BÓVEDA',
                title: 'DON PUTREFACTO Y EL MAPA DE CASINOS',
                bgKey: 'story_5',
                camFocus: { x: 688, y: 340, scaleFrom: 1.11, scaleTo: 1.04 },
                narration: '«Cinco casinos gobiernan la noche bajo el mando del Crupier Don Putrefacto, atado a una regla que tampoco exige pensar: pedir con 16 y plantarse en 17. Déjalo sin un solo centavo ($0) en cada mesa para desbloquear el siguiente casino.»'
            }
        ];

        this.paintingImage = this.add.image(688, 340, 'story_1').setDepth(1);
        this.paintingOverlay = this.add.graphics().setDepth(2);

        this.createWitcherEmbers();

        const letterbox = this.add.graphics().setDepth(10);
        letterbox.fillStyle(0x030608, 0.94);
        letterbox.fillRect(0, 0, 1376, 98);
        letterbox.lineStyle(2, 0xd4af37, 0.55);
        letterbox.lineBetween(60, 98, 1316, 98);

        letterbox.fillStyle(0x030608, 0.95);
        letterbox.fillRect(0, 548, 1376, 220);
        letterbox.lineStyle(2, 0xd4af37, 0.65);
        letterbox.lineBetween(60, 548, 1316, 548);

        letterbox.lineStyle(1, 0x9ef01a, 0.25);
        letterbox.strokeRect(60, 22, 1256, 724);

        this.txtChapter = this.add.text(688, 34, '', {
            fontFamily: 'Cinzel, serif',
            fontSize: '14px',
            fontWeight: '700',
            color: '#d4af37',
            letterSpacing: 4
        }).setOrigin(0.5).setDepth(12);

        this.txtTitle = this.add.text(688, 66, '', {
            fontFamily: 'Cinzel, serif',
            fontSize: '26px',
            fontWeight: '900',
            color: '#f1faee',
            stroke: '#000000',
            strokeThickness: 5
        }).setOrigin(0.5).setDepth(12);

        this.txtNarration = this.add.text(688, 608, '', {
            fontFamily: 'Cinzel, serif',
            fontSize: '20px',
            fontWeight: '700',
            color: '#e2e8f0',
            align: 'center',
            wordWrap: { width: 1120 },
            lineSpacing: 8
        }).setOrigin(0.5).setDepth(12);

        this.chapterDots = this.add.graphics().setDepth(12);

        this.btnPrev = this.createWitcherNavButton(170, 714, 180, 40, '◀ ANTERIOR', () => {
            if (this.currentStep > 0) this.showStoryPoint(this.currentStep - 1);
        });

        this.btnNext = this.createWitcherNavButton(1206, 714, 210, 40, 'SIGUIENTE ▶', () => {
            this.advanceStoryPoint();
        });

        this.btnSkip = this.createWitcherNavButton(688, 714, 210, 36, 'SALTAR AL MAPA ⏭', () => {
            this.finishCinematic();
        });

        this.input.keyboard.on('keydown-SPACE', () => this.advanceStoryPoint());
        this.input.keyboard.on('keydown-ENTER', () => this.advanceStoryPoint());
        this.input.keyboard.on('keydown-RIGHT', () => this.advanceStoryPoint());
        this.input.keyboard.on('keydown-LEFT', () => {
            if (this.currentStep > 0) this.showStoryPoint(this.currentStep - 1);
        });
        this.input.keyboard.on('keydown-ESC', () => this.finishCinematic());

        this.showStoryPoint(0);
    }

    createWitcherNavButton(x, y, w, h, label, onClick) {
        const container = this.add.container(x, y).setDepth(14);
        const bg = this.add.graphics();
        bg.fillStyle(0x0c171b, 0.95);
        bg.fillRoundedRect(-w / 2, -h / 2, w, h, 6);
        bg.lineStyle(1.5, 0xd4af37, 0.7);
        bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 6);

        const txt = this.add.text(0, 0, label, {
            fontFamily: 'Cinzel, serif',
            fontSize: '14px',
            fontWeight: '700',
            color: '#fde047'
        }).setOrigin(0.5);

        container.add([bg, txt]);
        container.setSize(w, h);
        applyExactContainerBorderGlow(this, container, w, h, 6, onClick, 0x9ef01a);
        return { container, txt };
    }

    createWitcherEmbers() {
        this.embers = [];
        for (let i = 0; i < 22; i++) {
            const c = this.add.circle(
                Math.random() * 1376,
                100 + Math.random() * 440,
                1.5 + Math.random() * 2.2,
                i % 2 === 0 ? 0xd4af37 : 0x9ef01a,
                0.35 + Math.random() * 0.4
            ).setDepth(5);
            this.embers.push({
                sprite: c,
                vx: -0.25 - Math.random() * 0.4,
                vy: -0.3 - Math.random() * 0.5
            });
        }
    }

    showStoryPoint(index) {
        this.currentStep = index;
        const sp = this.storyPoints[index];
        if (!sp) return;

        sounds.init();
        sounds.playWitcherChord(index);

        this.txtChapter.setText(sp.chapter);
        this.txtTitle.setText(sp.title);

        this.tweens.killTweensOf(this.paintingImage);
        this.paintingImage.setTexture(sp.bgKey);
        this.paintingImage.clearTint();
        this.paintingImage.setAlpha(0.25);
        this.paintingImage.setPosition(688, 345);
        this.paintingImage.setScale(sp.camFocus.scaleFrom);

        this.tweens.add({
            targets: this.paintingImage,
            alpha: 1,
            duration: 500,
            ease: 'Sine.easeOut'
        });

        this.tweens.add({
            targets: this.paintingImage,
            scale: sp.camFocus.scaleTo,
            duration: 6500,
            ease: 'Sine.easeInOut'
        });

        this.paintingOverlay.clear();

        if (this.typewriterEvent) this.typewriterEvent.remove();
        this.txtNarration.setText('');
        let charIndex = 0;
        const fullText = sp.narration;

        this.typewriterEvent = this.time.addEvent({
            delay: 22,
            repeat: fullText.length - 1,
            callback: () => {
                charIndex++;
                this.txtNarration.setText(fullText.substring(0, charIndex));
                if (charIndex % 5 === 0) {
                    sounds.playVoiceBlip(140);
                }
            }
        });

        this.chapterDots.clear();
        for (let i = 0; i < this.storyPoints.length; i++) {
            const dx = 688 + (i - 2) * 32;
            const dy = 674;
            const active = i === index;
            this.chapterDots.fillStyle(active ? 0x9ef01a : 0x334155, 1);
            this.chapterDots.fillCircle(dx, dy, active ? 6 : 4);
            if (active) {
                this.chapterDots.lineStyle(2, 0xfde047, 0.9);
                this.chapterDots.strokeCircle(dx, dy, 9);
            }
        }

        this.btnPrev.container.setVisible(index > 0);
        this.btnNext.txt.setText(index === this.storyPoints.length - 1 ? 'IR AL MAPA ▶' : 'SIGUIENTE ▶');
    }

    advanceStoryPoint() {
        const sp = this.storyPoints[this.currentStep];
        if (sp && this.txtNarration.text.length < sp.narration.length) {
            if (this.typewriterEvent) this.typewriterEvent.remove();
            this.txtNarration.setText(sp.narration);
            return;
        }

        if (this.currentStep < this.storyPoints.length - 1) {
            this.showStoryPoint(this.currentStep + 1);
        } else {
            this.finishCinematic();
        }
    }

    finishCinematic() {
        if (this.typewriterEvent) this.typewriterEvent.remove();
        this.scene.start('BootLoadingScene', { targetScene: 'CasinoMapScene', quick: true });
    }

    update() {
        if (this.embers) {
            this.embers.forEach(e => {
                e.sprite.x += e.vx;
                e.sprite.y += e.vy;
                if (e.sprite.y < 100) e.sprite.y = 540;
                if (e.sprite.x < 0) e.sprite.x = 1376;
            });
        }
    }
}

// ============================================================================
// 8. ESCENA DE MAPA DE CASINOS (PÁGINA 5)
// ============================================================================
class CasinoMapScene extends Phaser.Scene {
    constructor() {
        super({ key: 'CasinoMapScene' });
    }

    create() {
        this.add.image(688, 384, 'screen_mapa');

        const maxUnlocked = window.GameState.unlockedCasinoMax || 1;
        if (window.GameState.selectedCasinoId > maxUnlocked) {
            window.GameState.selectedCasinoId = maxUnlocked;
        }

        this.selectionRing = this.add.graphics().setDepth(15);
        this.lockIndicators = this.add.graphics().setDepth(16);

        CASINO_LEVELS.forEach((level) => {
            const { x, y } = level.nodePos;
            const isUnlocked = level.id <= maxUnlocked;

            if (!isUnlocked) {
                this.lockIndicators.fillStyle(0x05080a, 0.72);
                this.lockIndicators.fillCircle(x, y, 42);
                this.lockIndicators.lineStyle(2.5, 0x64748b, 0.9);
                this.lockIndicators.strokeCircle(x, y, 42);

                this.add.text(x, y, '🔒', {
                    fontSize: '26px'
                }).setOrigin(0.5).setDepth(17);
            }

            createExactCircleBorderHitbox(this, x, y, 44, () => {
                this.trySelectCasinoLevel(level.id);
            }, isUnlocked ? 0x9ef01a : 0xef4444);
        });

        this.infoBanner = this.add.container(285, 698).setDepth(20);
        const infoBg = this.add.graphics();
        infoBg.fillStyle(0x0c1d21, 0.95);
        infoBg.fillRoundedRect(-235, -36, 470, 72, 12);
        infoBg.lineStyle(2.5, 0x9ef01a, 0.9);
        infoBg.strokeRoundedRect(-235, -36, 470, 72, 12);

        this.infoTitle = this.add.text(-218, -26, '', {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '17px',
            color: '#9ef01a'
        });
        this.infoSub = this.add.text(-218, -3, '', {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '12.5px',
            fontWeight: '700',
            color: '#fde047'
        });
        this.infoDesc = this.add.text(-218, 15, '', {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '11px',
            color: '#cbd5e1'
        });
        this.infoBanner.add([infoBg, this.infoTitle, this.infoSub, this.infoDesc]);

        this.selectCasinoLevel(window.GameState.selectedCasinoId);

        const polyJugar = [
            { x: 566, y: 658 }, { x: 808, y: 658 }, { x: 818, y: 668 }, { x: 818, y: 733 },
            { x: 808, y: 743 }, { x: 566, y: 743 }, { x: 556, y: 733 }, { x: 556, y: 668 }
        ];
        createExactBorderPolygonHitbox(this, polyJugar, () => {
            const chosenId = window.GameState.selectedCasinoId;
            if (chosenId <= (window.GameState.unlockedCasinoMax || 1)) {
                this.scene.start('BootLoadingScene', {
                    targetScene: 'BlackjackScene',
                    targetData: { casinoId: chosenId },
                    quick: true
                });
            }
        }, 0x9ef01a);

        const polyVolver = [
            { x: 1126, y: 658 }, { x: 1298, y: 658 }, { x: 1308, y: 668 }, { x: 1308, y: 733 },
            { x: 1298, y: 743 }, { x: 1126, y: 743 }, { x: 1116, y: 733 }, { x: 1116, y: 668 }
        ];
        createExactBorderPolygonHitbox(this, polyVolver, () => {
            this.scene.start('BootLoadingScene', { targetScene: 'MainMenuScene', quick: true });
        }, 0xfde047);
    }

    trySelectCasinoLevel(id) {
        const maxUnlocked = window.GameState.unlockedCasinoMax || 1;
        const level = CASINO_LEVELS.find(c => c.id === id);
        if (!level) return;

        if (id > maxUnlocked) {
            sounds.playBust();
            this.infoTitle.setText(`🔒 ${level.name.toUpperCase()} (BLOQUEADO)`);
            this.infoTitle.setColor('#f97316');
            this.infoSub.setText(`Primero debes superar el Casino ${id - 1}`);
            this.infoDesc.setText('Deja al Crupier sin un centavo ($0) en el casino anterior para acceder.');
            return;
        }

        this.selectCasinoLevel(id);
    }

    selectCasinoLevel(id) {
        const level = CASINO_LEVELS.find(c => c.id === id) || CASINO_LEVELS[0];
        window.GameState.selectedCasinoId = level.id;

        this.selectionRing.clear();
        this.selectionRing.lineStyle(3.5, 0x9ef01a, 1);
        this.selectionRing.strokeCircle(level.nodePos.x, level.nodePos.y, 44);
        this.selectionRing.lineStyle(1.8, 0xfde047, 0.9);
        this.selectionRing.strokeCircle(level.nodePos.x, level.nodePos.y, 49);

        this.infoTitle.setText(level.name.toUpperCase());
        this.infoTitle.setColor('#9ef01a');
        this.infoSub.setText(`${level.subtitle}  •  Bóveda Crupier: $${level.dealerStartBankroll}`);
        this.infoDesc.setText(level.desc);
    }
}

// ============================================================================
// 9. ESCENA "¡ZONA EN DESARROLLO! ESTAMOS TRABAJANDO..." (PÁGINA 7 DEL PDF)
// ============================================================================
class WorkInProgressScene extends Phaser.Scene {
    constructor() {
        super({ key: 'WorkInProgressScene' });
    }

    create() {
        this.add.image(688, 384, 'screen_desarrollo');

        const orangeBulb = this.add.circle(1108, 405, 16, 0xf97316, 0.25);
        const greenBulb = this.add.circle(1335, 422, 18, 0x9ef01a, 0.25);
        orangeBulb.setBlendMode(Phaser.BlendModes.ADD);
        greenBulb.setBlendMode(Phaser.BlendModes.ADD);

        this.tweens.add({
            targets: [orangeBulb, greenBulb],
            alpha: { from: 0.1, to: 0.45 },
            scale: { from: 0.9, to: 1.25 },
            duration: 750,
            yoyo: true,
            repeat: -1
        });

        const btnContainer = this.add.container(135, 712);
        const w = 176;
        const h = 54;
        const btnBg = this.add.graphics();
        btnBg.fillStyle(0x28383b, 0.94);
        btnBg.fillRoundedRect(-w / 2, -h / 2, w, h, 10);
        btnBg.lineStyle(2.5, 0x05080a, 1);
        btnBg.strokeRoundedRect(-w / 2, -h / 2, w, h, 10);

        const btnTxt = this.add.text(0, 0, 'VOLVER', {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '24px',
            color: '#9ef01a',
            stroke: '#05080a',
            strokeThickness: 5
        }).setOrigin(0.5);

        btnContainer.add([btnBg, btnTxt]);
        btnContainer.setSize(w, h);
        applyExactContainerBorderGlow(this, btnContainer, w, h, 10, () => {
            this.scene.start('BootLoadingScene', { targetScene: 'MainMenuScene', quick: true });
        }, 0x9ef01a);

        this.input.keyboard.on('keydown-ESC', () => {
            this.scene.start('BootLoadingScene', { targetScene: 'MainMenuScene', quick: true });
        });
    }
}

// ============================================================================
// 10. OVERLAY MENÚ DE PAUSA (PÁGINA 3)
// ============================================================================
class PauseOverlayScene extends Phaser.Scene {
    constructor() {
        super({ key: 'PauseOverlayScene' });
    }

    create() {
        this.add.image(688, 384, 'screen_pausa');

        const polyContinuar = [
            { x: 478, y: 222 }, { x: 898, y: 222 }, { x: 907, y: 232 }, { x: 907, y: 252 },
            { x: 927, y: 273 }, { x: 907, y: 294 }, { x: 907, y: 314 }, { x: 898, y: 322 },
            { x: 478, y: 322 }, { x: 469, y: 314 }, { x: 469, y: 294 }, { x: 448, y: 273 },
            { x: 469, y: 252 }, { x: 469, y: 232 }
        ];
        createExactBorderPolygonHitbox(this, polyContinuar, () => {
            this.scene.stop('PauseOverlayScene');
        }, 0x9ef01a);

        const polyOpciones = [
            { x: 478, y: 347 }, { x: 898, y: 347 }, { x: 907, y: 357 }, { x: 907, y: 376 },
            { x: 927, y: 397 }, { x: 907, y: 418 }, { x: 907, y: 435 }, { x: 898, y: 444 },
            { x: 478, y: 444 }, { x: 469, y: 435 }, { x: 469, y: 418 }, { x: 448, y: 397 },
            { x: 469, y: 376 }, { x: 469, y: 357 }
        ];
        createExactBorderPolygonHitbox(this, polyOpciones, () => {
            this.scene.launch('OptionsOverlayScene');
        }, 0xf97316);

        const polySalir = [
            { x: 478, y: 472 }, { x: 898, y: 472 }, { x: 907, y: 482 }, { x: 907, y: 497 },
            { x: 927, y: 518 }, { x: 907, y: 539 }, { x: 907, y: 555 }, { x: 898, y: 564 },
            { x: 478, y: 564 }, { x: 469, y: 555 }, { x: 469, y: 539 }, { x: 448, y: 518 },
            { x: 469, y: 497 }, { x: 469, y: 482 }
        ];
        createExactBorderPolygonHitbox(this, polySalir, () => {
            this.scene.stop('BlackjackScene');
            this.scene.stop('PauseOverlayScene');
            this.scene.start('BootLoadingScene', { targetScene: 'MainMenuScene', quick: true });
        }, 0x9ef01a);
    }
}

// ============================================================================
// 11. OVERLAY MENÚ DE OPCIONES (PÁGINA 4)
// ============================================================================
class OptionsOverlayScene extends Phaser.Scene {
    constructor() {
        super({ key: 'OptionsOverlayScene' });
    }

    create() {
        this.add.image(688, 384, 'screen_opciones');

        this.soundBadgeBg = this.add.graphics();
        this.soundBadgeTxt = this.add.text(850, 263, sounds.muted ? 'NO' : 'SÍ', {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '26px',
            color: sounds.muted ? '#ef4444' : '#9ef01a',
            stroke: '#05080a',
            strokeThickness: 5
        }).setOrigin(0.5);

        const updateSoundBadge = () => {
            this.soundBadgeBg.clear();
            this.soundBadgeBg.fillStyle(0x28383b, 1);
            this.soundBadgeBg.fillRoundedRect(822, 238, 56, 48, 8);
            this.soundBadgeTxt.setText(sounds.muted ? 'NO' : 'SÍ');
            this.soundBadgeTxt.setColor(sounds.muted ? '#ef4444' : '#9ef01a');
        };
        updateSoundBadge();

        const polySonidoSwitch = [
            { x: 745, y: 222 }, { x: 880, y: 222 }, { x: 886, y: 228 }, { x: 886, y: 296 },
            { x: 880, y: 302 }, { x: 745, y: 302 }, { x: 739, y: 296 }, { x: 739, y: 228 }
        ];
        createExactBorderPolygonHitbox(this, polySonidoSwitch, () => {
            sounds.toggleMute();
            updateSoundBadge();
        }, 0x9ef01a);

        const minX = 695;
        const maxX = 885;

        this.skullKnob = this.add.image(minX + sounds.volume * (maxX - minX), 392, 'skull_knob')
            .setInteractive({ draggable: true, cursor: 'pointer' });

        const updateVolumeVisual = () => {
            this.skullKnob.x = minX + sounds.volume * (maxX - minX);
        };
        updateVolumeVisual();

        this.input.setDraggable(this.skullKnob);
        this.skullKnob.on('drag', (pointer, dragX) => {
            const clamped = Phaser.Math.Clamp(dragX, minX, maxX);
            const ratio = (clamped - minX) / (maxX - minX);
            sounds.setVolume(ratio);
            if (sounds.muted && ratio > 0) {
                sounds.muted = false;
                updateSoundBadge();
            }
            updateVolumeVisual();
        });

        const volZone = this.add.zone(790, 392, 220, 48).setInteractive({ cursor: 'pointer' });
        volZone.on('pointerdown', (pointer) => {
            const clamped = Phaser.Math.Clamp(pointer.x, minX, maxX);
            sounds.setVolume((clamped - minX) / (maxX - minX));
            updateVolumeVisual();
            sounds.playStoneClack(1.1);
        });

        const screenModeBg = this.add.graphics();
        screenModeBg.fillStyle(0x1f2e30, 1);
        screenModeBg.fillRoundedRect(748, 488, 126, 58, 8);

        this.screenModeTxt = this.add.text(811, 517, document.fullscreenElement ? 'PANTALLA\nCOMPLETA' : 'MODO\nVENTANA', {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '15px',
            fontWeight: '900',
            color: '#d9f99d',
            align: 'center'
        }).setOrigin(0.5);

        const polyPantallaSelector = [
            { x: 745, y: 468 }, { x: 882, y: 468 }, { x: 890, y: 476 }, { x: 890, y: 498 },
            { x: 915, y: 518 }, { x: 890, y: 538 }, { x: 890, y: 560 }, { x: 882, y: 568 },
            { x: 745, y: 568 }, { x: 737, y: 560 }, { x: 737, y: 538 }, { x: 710, y: 518 },
            { x: 737, y: 498 }, { x: 737, y: 476 }
        ];
        createExactBorderPolygonHitbox(this, polyPantallaSelector, () => {
            if (!document.fullscreenElement) {
                document.documentElement.requestFullscreen().catch(() => {});
                this.screenModeTxt.setText('PANTALLA\nCOMPLETA');
            } else {
                document.exitFullscreen().catch(() => {});
                this.screenModeTxt.setText('MODO\nVENTANA');
            }
        }, 0xf97316);

        const polyAceptar = [
            { x: 1092, y: 654 }, { x: 1298, y: 654 }, { x: 1308, y: 664 }, { x: 1308, y: 732 },
            { x: 1298, y: 742 }, { x: 1092, y: 742 }, { x: 1082, y: 732 }, { x: 1082, y: 664 }
        ];
        createExactBorderPolygonHitbox(this, polyAceptar, () => {
            this.scene.stop('OptionsOverlayScene');
        }, 0x9ef01a);
    }
}

// ============================================================================
// 12. OVERLAY RECOMPENSA / VICTORIA Y DERROTA (PÁGINA 6: PANTALLAS DEDICADAS)
// ============================================================================
class VictoryOverlayScene extends Phaser.Scene {
    constructor() {
        super({ key: 'VictoryOverlayScene' });
    }

    init(data) {
        this.isVictory = data && data.isVictory !== undefined ? data.isVictory : true;
        this.reasonText = (data && data.reasonText) || '¡Dejaste al Crupier sin un centavo ($0)!';
        this.nextCasinoId = (data && data.nextCasinoId) || null;
    }

    create() {
        const screenKey = this.isVictory ? 'screen_victoria_only' : 'screen_derrota_only';
        this.add.image(688, 384, screenKey);

        const subBanner = this.add.graphics();
        subBanner.fillStyle(0x091316, 0.94);
        subBanner.fillRoundedRect(420, 204, 536, 36, 10);
        subBanner.lineStyle(2, this.isVictory ? 0x9ef01a : 0xf97316, 0.9);
        subBanner.strokeRoundedRect(420, 204, 536, 36, 10);

        this.add.text(688, 222, this.reasonText, {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '14.5px',
            fontWeight: '800',
            color: this.isVictory ? '#9ef01a' : '#fdba74'
        }).setOrigin(0.5);

        const polyContinuar = [
            { x: 530, y: 465 }, { x: 846, y: 465 }, { x: 855, y: 475 }, { x: 855, y: 536 },
            { x: 846, y: 546 }, { x: 530, y: 546 }, { x: 520, y: 536 }, { x: 520, y: 475 }
        ];
        createExactBorderPolygonHitbox(this, polyContinuar, () => {
            this.scene.stop('VictoryOverlayScene');
            this.scene.stop('BlackjackScene');

            if (this.isVictory && this.nextCasinoId) {
                window.GameState.selectedCasinoId = this.nextCasinoId;
                this.scene.start('BootLoadingScene', {
                    targetScene: 'BlackjackScene',
                    targetData: { casinoId: this.nextCasinoId },
                    quick: true
                });
            } else if (this.isVictory && !this.nextCasinoId) {
                this.scene.start('BootLoadingScene', { targetScene: 'CasinoMapScene', quick: true });
            } else {
                this.scene.start('BootLoadingScene', {
                    targetScene: 'BlackjackScene',
                    targetData: { casinoId: window.GameState.selectedCasinoId },
                    quick: true
                });
            }
        }, 0x9ef01a);

        const polyReintentar = [
            { x: 524, y: 568 }, { x: 852, y: 568 }, { x: 862, y: 578 }, { x: 862, y: 642 },
            { x: 852, y: 652 }, { x: 524, y: 652 }, { x: 514, y: 642 }, { x: 514, y: 578 }
        ];
        createExactBorderPolygonHitbox(this, polyReintentar, () => {
            this.scene.stop('VictoryOverlayScene');
            this.scene.stop('BlackjackScene');
            this.scene.start('BootLoadingScene', {
                targetScene: 'BlackjackScene',
                targetData: { casinoId: window.GameState.selectedCasinoId },
                quick: true
            });
        }, 0xf97316);

        const polySalir = [
            { x: 566, y: 668 }, { x: 810, y: 668 }, { x: 819, y: 677 }, { x: 819, y: 737 },
            { x: 810, y: 746 }, { x: 566, y: 746 }, { x: 557, y: 737 }, { x: 557, y: 677 }
        ];
        createExactBorderPolygonHitbox(this, polySalir, () => {
            this.scene.stop('BlackjackScene');
            this.scene.stop('VictoryOverlayScene');
            this.scene.start('BootLoadingScene', { targetScene: 'CasinoMapScene', quick: true });
        }, 0x9ef01a);
    }
}

// ============================================================================
// 13. LÓGICA DEL MAZO Y EVALUACIÓN DE BLACKJACK 21
// ============================================================================
class BlackjackDeck {
    constructor(numDecks = 4) {
        this.numDecks = numDecks;
        this.cards = [];
        this.reset();
    }

    reset() {
        this.cards = [];
        const suits = ['S', 'H', 'D', 'C'];
        const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        for (let d = 0; d < this.numDecks; d++) {
            for (const suit of suits) {
                for (const value of values) {
                    this.cards.push({ suit, value });
                }
            }
        }
        this.shuffle();
    }

    shuffle() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    draw() {
        if (this.cards.length < 20) this.reset();
        return this.cards.pop();
    }
}

function calculateScore(hand) {
    let score = 0;
    let aces = 0;
    for (const card of hand) {
        if (card.value === 'A') {
            aces++;
            score += 11;
        } else if (['K', 'Q', 'J', '10'].includes(card.value)) {
            score += 10;
        } else {
            score += parseInt(card.value, 10);
        }
    }
    while (score > 21 && aces > 0) {
        score -= 10;
        aces--;
    }
    return {
        score,
        isBust: score > 21,
        isBlackjack: hand.length === 2 && score === 21,
        isSoft: aces > 0
    };
}

// ============================================================================
// 14. ESCENA PRINCIPAL DE LA MESA EN PRIMERA PERSONA (FICHAS $5-$500 Y TAPICES 1..5)
// ============================================================================
class BlackjackScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BlackjackScene' });
    }

    init(data) {
        const maxUnlocked = window.GameState.unlockedCasinoMax || 1;
        let requestedId = (data && data.casinoId) || window.GameState.selectedCasinoId || 1;
        if (requestedId > maxUnlocked) requestedId = maxUnlocked;

        this.currentCasino = CASINO_LEVELS.find(c => c.id === requestedId) || CASINO_LEVELS[0];
        window.GameState.selectedCasinoId = this.currentCasino.id;

        this.bankroll = this.currentCasino.startBankroll || 1000;
        this.dealerBankroll = this.currentCasino.dealerStartBankroll || 500;
        this.dealerMaxBankroll = this.dealerBankroll;

        this.currentBet = 0;
        this.previousBet = 0;
        this.trayCounts = { c5: 0, c25: 0, c50: 0, c100: 0, c500: 0 };
        this.stats = { wins: 0, losses: 0, pushes: 0 };

        this.playerHand = [];
        this.dealerHand = [];
        this.playerCardSprites = [];
        this.dealerCardSprites = [];
        this.placedChipSprites = [];

        this.gameState = 'BETTING';
        this.dealerHoleCardHidden = true;
        this.jawTalkTimer = null;
    }

    create() {
        sounds.init();
        this.deck = new BlackjackDeck(4);
        window.blackjackGame = this;

        this.createAnimatedCasinoHall();
        this.createArticulatedDonPutrefacto();
        this.createForegroundTableAndProps();
        this.createHUDAndSpeechBubble();
        this.createStoneActionButtons();
        this.setupKeyboard();

        this.sayDealer('welcome', 'idle');
        this.updateStatus(
            `${this.currentCasino.name} (${this.currentCasino.subtitle}) — Fichas de $5 a $500 en la bandeja (Mín: $${this.currentCasino.minBet})`,
            '#a3e635'
        );
        this.updateButtonStates();
    }

    createAnimatedCasinoHall() {
        this.add.image(688, 384, 'table_hall_bg').setDepth(1);

        const spotX = [375, 688, 1000];
        this.spotlights = [];
        spotX.forEach((sx, idx) => {
            const sp = this.add.image(sx, 155, 'table_spotlight').setDepth(2);
            sp.setTint(this.currentCasino.spotlightColor || 0xa3e635);
            this.tweens.add({
                targets: sp,
                alpha: { from: 0.72, to: 1 },
                scaleX: { from: 0.96, to: 1.04 },
                duration: 1800 + idx * 350,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
            this.spotlights.push(sp);
        });

        const seatedSilhouettes = [
            { x: 252, y: 345, dir: -1 },
            { x: 472, y: 332, dir: 1 },
            { x: 878, y: 335, dir: 1 },
            { x: 1215, y: 342, dir: 1 },
            { x: 1320, y: 338, dir: -1 }
        ];
        seatedSilhouettes.forEach((s, i) => {
            const container = this.add.container(s.x, s.y).setDepth(2);
            const g = this.add.graphics();
            g.fillStyle(0x0b1c20, 1);
            g.fillRoundedRect(-18, 0, 36, 62, 10);
            const head = this.add.circle(0, -16, 14, 0x0b1c20, 1);
            const arm = this.add.rectangle(s.dir * 18, 14, 26, 9, 0x0b1c20, 1);
            container.add([g, head, arm]);

            this.tweens.add({
                targets: head,
                y: -13,
                x: s.dir * 2,
                duration: 1100 + i * 230,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
            this.tweens.add({
                targets: arm,
                angle: s.dir * 14,
                duration: 900 + i * 190,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });
        });

        const stars = [
            { x: 170, y: 125, col: 0xd9f99d, s: 1 },
            { x: 445, y: 215, col: 0xfdba74, s: 0.7 },
            { x: 1228, y: 78, col: 0xa3e635, s: 1.25 },
            { x: 1280, y: 68, col: 0xf97316, s: 0.8 },
            { x: 1235, y: 222, col: 0xfdba74, s: 0.75 }
        ];
        stars.forEach((st, i) => {
            const g = this.add.graphics().setPosition(st.x, st.y).setDepth(3);
            g.fillStyle(st.col, 1);
            const r = 12 * st.s;
            g.beginPath();
            g.moveTo(0, -r);
            g.lineTo(r * 0.28, -r * 0.28);
            g.lineTo(r, 0);
            g.lineTo(r * 0.28, r * 0.28);
            g.lineTo(0, r);
            g.lineTo(-r * 0.28, r * 0.28);
            g.lineTo(-r, 0);
            g.lineTo(-r * 0.28, -r * 0.28);
            g.closePath();
            g.fill();

            this.tweens.add({
                targets: g,
                scale: { from: 0.65, to: 1.15 },
                alpha: { from: 0.45, to: 1 },
                duration: 850 + i * 170,
                yoyo: true,
                repeat: -1
            });
        });
    }

    createArticulatedDonPutrefacto() {
        this.dealerBodyContainer = this.add.container(688, 315).setDepth(4);

        this.dealerTorso = this.add.image(0, 12, 'dealer_rig_torso');
        this.dealerHeadContainer = this.add.container(0, -82);

        this.dealerJaw = this.add.image(0, 32, 'dealer_rig_jaw');
        this.dealerSkull = this.add.image(0, -8, 'dealer_rig_skull');

        this.dealerEyeLeft = this.add.circle(-20, -2, 3.8, 0xf97316, 1);
        this.dealerEyeRight = this.add.circle(20, -2, 3.8, 0xf97316, 1);

        this.dealerHat = this.add.image(-12, -56, 'dealer_rig_hat');

        this.dealerHeadContainer.add([
            this.dealerJaw,
            this.dealerSkull,
            this.dealerEyeLeft,
            this.dealerEyeRight,
            this.dealerHat
        ]);

        this.dealerBodyContainer.add([this.dealerTorso, this.dealerHeadContainer]);

        this.tweens.add({
            targets: this.dealerTorso,
            y: 16,
            scaleX: 1.012,
            scaleY: 0.99,
            duration: 1600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.tweens.add({
            targets: this.dealerHeadContainer,
            y: -86,
            angle: { from: -1.5, to: 1.5 },
            duration: 2100,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        this.dealerHandRight = this.add.image(612, 436, 'dealer_rig_hand_right').setDepth(7);
        this.dealerHandLeft = this.add.image(742, 422, 'dealer_rig_hand_left').setDepth(7);

        this.tweens.add({
            targets: this.dealerHandRight,
            y: 440,
            angle: 1.5,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }

    animateDealerHandDeal() {
        if (!this.dealerHandLeft || !this.dealerHandRight) return;
        this.tweens.add({
            targets: this.dealerHandLeft,
            x: 785,
            y: 438,
            angle: -12,
            duration: 130,
            yoyo: true,
            ease: 'Power2'
        });
        this.tweens.add({
            targets: this.dealerHandRight,
            y: 452,
            angle: -8,
            duration: 140,
            yoyo: true,
            ease: 'Power2'
        });
    }

    // --- 14.3 TAPIZ EXCLUSIVO DEL NIVEL + BANDEJA DE 5 FICHAS ($5 a $500) + ZAPATO + LIBRO ---
    createForegroundTableAndProps() {
        // Cargar el tapiz de mesa exclusivo del Casino actual (table_foreground_1..5)
        const tableKey = `table_foreground_${this.currentCasino.id}`;
        this.add.image(688, 384, tableKey).setDepth(5);

        // 1. Zapato dispensador de cartas (x: 948, y: 422)
        this.cardShoeSprite = this.add.image(948, 422, 'prop_card_shoe').setDepth(7);

        // 2. Bandeja de Piedra de 5 Columnas ($5, $25, $50, $100, $500) abajo a la izquierda (x: 226, y: 632)
        this.chipTraySprite = this.add.image(226, 632, 'prop_stone_chip_tray_5').setDepth(14);

        const colConfigs = [
            { val: 5, key: 'c5', x: 64, counterX: 50, label: '$5', color: 0xe63946 },
            { val: 25, key: 'c25', x: 140, counterX: 126, label: '$25', color: 0xa3e635 },
            { val: 50, key: 'c50', x: 216, counterX: 202, label: '$50', color: 0xf97316 },
            { val: 100, key: 'c100', x: 292, counterX: 278, label: '$100', color: 0x38bdf8 },
            { val: 500, key: 'c500', x: 368, counterX: 354, label: '$500', color: 0xc084fc }
        ];

        this.trayCounterTexts = {};

        colConfigs.forEach(col => {
            // Contador digital verde en la base de cada columna
            this.trayCounterTexts[col.key] = this.add.text(col.counterX, 728, '0', {
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: '21px',
                fontWeight: '900',
                color: '#a3e635'
            }).setOrigin(0.5).setDepth(15);

            // Etiqueta de valor sobre cada columna ($5 | $25 | $50 | $100 | $500)
            this.add.text(col.x, 512, col.label, {
                fontFamily: 'Luckiest Guy, cursive',
                fontSize: '17px',
                color: '#ffffff',
                stroke: '#05080a',
                strokeThickness: 4
            }).setOrigin(0.5).setDepth(16);

            // Contorno exacto de cada una de las 5 ranuras de fichas
            const slotPoly = [
                { x: col.x - 30, y: 525 },
                { x: col.x + 30, y: 525 },
                { x: col.x + 22, y: 665 },
                { x: col.x - 38, y: 665 }
            ];
            createExactBorderPolygonHitbox(this, slotPoly, () => {
                this.addBet(col.val, col.key);
            }, col.color, 16);
        });

        // 3. Libro de "REGLAS" con Calavera abajo a la derecha (x: 1025, y: 618)
        this.bookReglasSprite = this.add.image(1025, 618, 'prop_book_reglas').setDepth(14);
        const bookPoly = [
            { x: 932, y: 530 }, { x: 1104, y: 518 }, { x: 1118, y: 698 }, { x: 944, y: 710 }
        ];
        createExactBorderPolygonHitbox(this, bookPoly, () => {
            this.toggleRulesModal();
        }, 0xa3e635, 16);

        this.createRulesParchmentModal();
    }

    createRulesParchmentModal() {
        this.rulesModalContainer = this.add.container(688, 384).setDepth(45).setVisible(false);

        const bg = this.add.graphics();
        bg.fillStyle(0x061013, 0.96);
        bg.fillRoundedRect(-290, -195, 580, 390, 18);
        bg.lineStyle(3.5, 0xa3e635, 1);
        bg.strokeRoundedRect(-290, -195, 580, 390, 18);

        const title = this.add.text(0, -155, '💀 GRIMORIO DE REGLAS (BLACKJACK 21) 💀', {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '23px',
            color: '#a3e635'
        }).setOrigin(0.5);

        const body = this.add.text(0, -15, [
            '• OBJETIVO DEL NIVEL: Deja a Don Putrefacto con $0 en su bóveda',
            '  para desbloquear y pasar automáticamente al siguiente Casino.',
            '• VALORES (CERO PENSAR): Cartas del 2 al 10 valen su número;',
            '  J, Q y K valen 10; el As vale 1 u 11 según te convenga.',
            '• BLACKJACK NATURAL (21 con 2 cartas): Paga 3 a 2 sobre la bóveda.',
            '• REGLA DE DON PUTREFACTO: Está obligado a pedir carta con 16',
            '  o menos, y a plantarse en 17 o más.',
            '• BANDEJA DE PIEDRA: Haz clic en las 5 columnas de fichas',
            '  ($5, $25, $50, $100 y $500) para armar tu apuesta en la mesa.'
        ].join('\n'), {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '15px',
            fontWeight: '600',
            color: '#e2e8f0',
            lineSpacing: 8
        }).setOrigin(0.5);

        const closeBtn = this.add.container(0, 148);
        const cBg = this.add.graphics();
        cBg.fillStyle(0x28383b, 1);
        cBg.fillRoundedRect(-90, -20, 180, 40, 8);
        cBg.lineStyle(2, 0xa3e635, 1);
        cBg.strokeRoundedRect(-90, -20, 180, 40, 8);
        const cTxt = this.add.text(0, 0, 'CERRAR LIBRO', {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '17px',
            color: '#a3e635'
        }).setOrigin(0.5);
        closeBtn.add([cBg, cTxt]);
        closeBtn.setSize(180, 40);
        applyExactContainerBorderGlow(this, closeBtn, 180, 40, 8, () => {
            this.rulesModalContainer.setVisible(false);
        });

        this.rulesModalContainer.add([bg, title, body, closeBtn]);
    }

    toggleRulesModal() {
        const nextVis = !this.rulesModalContainer.visible;
        this.rulesModalContainer.setVisible(nextVis);
        if (nextVis) {
            this.sayDealer('welcome', 'idle');
        }
    }

    createHUDAndSpeechBubble() {
        const hudCard = this.add.graphics().setDepth(20);
        hudCard.fillStyle(0x091619, 0.92);
        hudCard.fillRoundedRect(24, 18, 365, 108, 14);
        hudCard.lineStyle(2.5, 0xa3e635, 0.85);
        hudCard.strokeRoundedRect(24, 18, 365, 108, 14);

        this.add.text(42, 26, `${this.currentCasino.name.toUpperCase()} (MÍN: $${this.currentCasino.minBet})`, {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '11.5px',
            fontWeight: '900',
            color: '#a3e635'
        }).setDepth(21);

        this.txtBankroll = this.add.text(42, 44, `TU SALDO: $${this.bankroll}`, {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '22px',
            color: '#ffffff',
            stroke: '#000',
            strokeThickness: 4
        }).setDepth(21);

        this.txtDealerBankroll = this.add.text(42, 73, `BÓVEDA CRUPIER: $${this.dealerBankroll} / $${this.dealerMaxBankroll}`, {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '16.5px',
            color: '#f97316',
            stroke: '#000',
            strokeThickness: 3
        }).setDepth(21);

        this.dealerBarBg = this.add.graphics().setDepth(21);
        this.dealerBarBg.fillStyle(0x1e293b, 1);
        this.dealerBarBg.fillRoundedRect(42, 100, 326, 12, 5);

        this.dealerBarFill = this.add.graphics().setDepth(22);
        this.drawDealerHealthBar();

        this.createTopStonePill(1292, 40, '⏸ PAUSA', 0xa3e635, () => {
            this.scene.launch('PauseOverlayScene');
        });
        this.createTopStonePill(1292, 82, '🗺️ MAPA', 0xf97316, () => {
            this.scene.start('BootLoadingScene', { targetScene: 'CasinoMapScene', quick: true });
        });
        this.createTopStonePill(1292, 124, '🦴 FICHAS', 0xfde047, () => {
            if (window.showShopModal) window.showShopModal(this.bankroll);
        });

        this.dealerBubble = this.add.container(985, 195).setDepth(20);
        const dBubBg = this.add.graphics();
        dBubBg.fillStyle(0x091619, 0.95);
        dBubBg.fillRoundedRect(-175, -42, 350, 84, 14);
        dBubBg.lineStyle(2.5, 0xa3e635, 0.9);
        dBubBg.strokeRoundedRect(-175, -42, 350, 84, 14);
        dBubBg.fillStyle(0x091619, 0.95);
        dBubBg.fillTriangle(-175, -6, -206, 8, -175, 18);
        dBubBg.lineStyle(2.5, 0xa3e635, 0.9);
        dBubBg.lineBetween(-175, -6, -206, 8);
        dBubBg.lineBetween(-206, 8, -175, 18);

        this.dealerBubbleText = this.add.text(0, 0, '', {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '13.5px',
            fontWeight: '700',
            color: '#f1faee',
            align: 'center',
            wordWrap: { width: 324 },
            lineSpacing: 3
        }).setOrigin(0.5);
        this.dealerBubble.add([dBubBg, this.dealerBubbleText]);

        this.txtCurrentBet = this.add.text(688, 505, 'APUESTA: $0', {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '20px',
            color: '#ffffff',
            stroke: '#05080a',
            strokeThickness: 4
        }).setOrigin(0.5).setDepth(9);

        this.dealerScoreBadge = this.createScoreBadge(520, 445, 'Putrefacto: 0');
        this.playerScoreBadge = this.createScoreBadge(520, 610, 'Tu Mano: 0');
        this.dealerScoreBadge.container.setVisible(false);
        this.playerScoreBadge.container.setVisible(false);

        this.txtStatus = this.add.text(688, 744, '', {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '15px',
            fontWeight: '800',
            color: '#d9f99d',
            stroke: '#05080a',
            strokeThickness: 3,
            align: 'center'
        }).setOrigin(0.5).setDepth(20);

        this.bannerContainer = this.add.container(688, 505).setDepth(30).setVisible(false);
        const bannerBg = this.add.graphics();
        bannerBg.fillStyle(0x061013, 0.96);
        bannerBg.fillRoundedRect(-250, -34, 500, 68, 16);
        bannerBg.lineStyle(3.5, 0xa3e635, 1);
        bannerBg.strokeRoundedRect(-250, -34, 500, 68, 16);
        this.bannerText = this.add.text(0, 0, '', {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '25px',
            color: '#a3e635',
            stroke: '#000',
            strokeThickness: 5
        }).setOrigin(0.5);
        this.bannerContainer.add([bannerBg, this.bannerText]);
    }

    sayDealer(category, mood = 'idle') {
        const list = DEALER_QUOTES[category] || DEALER_QUOTES.welcome;
        const quote = list[Math.floor(Math.random() * list.length)];

        if (this.dealerBubbleText) {
            this.dealerBubbleText.setText(quote);
        }

        if (this.dealerEyeLeft && this.dealerEyeRight) {
            const eyeCol = mood === 'shock' ? 0xa3e635 : (mood === 'laugh' ? 0xfacc15 : 0xf97316);
            this.dealerEyeLeft.setFillStyle(eyeCol, 1);
            this.dealerEyeRight.setFillStyle(eyeCol, 1);
        }

        if (this.jawTalkTimer) this.jawTalkTimer.remove();
        let chaps = 0;
        const maxChaps = mood === 'laugh' ? 10 : 7;

        this.jawTalkTimer = this.time.addEvent({
            delay: 75,
            repeat: maxChaps,
            callback: () => {
                chaps++;
                if (this.dealerJaw) {
                    if (chaps <= maxChaps) {
                        const openOffset = (chaps % 2 === 1) ? (mood === 'shock' ? 16 : 11) : 2;
                        this.dealerJaw.y = 32 + openOffset;
                        if (chaps % 2 === 1) sounds.playVoiceBlip(mood === 'laugh' ? 185 : 150);
                    } else {
                        this.dealerJaw.y = mood === 'shock' ? 42 : 32;
                    }
                }
            }
        });
    }

    drawDealerHealthBar() {
        if (!this.dealerBarFill) return;
        this.dealerBarFill.clear();
        const ratio = Math.max(0, Math.min(1, this.dealerBankroll / this.dealerMaxBankroll));
        const fillW = Math.floor(326 * ratio);
        if (fillW > 0) {
            this.dealerBarFill.fillStyle(ratio > 0.35 ? 0xf97316 : 0xef4444, 1);
            this.dealerBarFill.fillRoundedRect(42, 100, fillW, 12, 5);
        }
    }

    createTopStonePill(x, y, label, borderColor, onClick) {
        const container = this.add.container(x, y).setDepth(20);
        const w = 122;
        const h = 34;
        const bg = this.add.graphics();
        bg.fillStyle(0x1f2e30, 0.95);
        bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
        bg.lineStyle(2, borderColor, 0.9);
        bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);

        const txt = this.add.text(0, 0, label, {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '14px',
            color: '#ffffff',
            stroke: '#000',
            strokeThickness: 3
        }).setOrigin(0.5);

        container.add([bg, txt]);
        container.setSize(w, h);
        applyExactContainerBorderGlow(this, container, w, h, 8, onClick, borderColor);
        return container;
    }

    createScoreBadge(x, y, initialText) {
        const container = this.add.container(x, y).setDepth(18);
        const bg = this.add.graphics();
        bg.fillStyle(0x091619, 0.94);
        bg.fillRoundedRect(-76, -15, 152, 30, 12);
        bg.lineStyle(2, 0xa3e635, 0.9);
        bg.strokeRoundedRect(-76, -15, 152, 30, 12);

        const text = this.add.text(0, 0, initialText, {
            fontFamily: 'Outfit, sans-serif',
            fontSize: '13.5px',
            fontWeight: '800',
            color: '#ffffff'
        }).setOrigin(0.5);

        container.add([bg, text]);
        return { container, text };
    }

    createStoneActionButtons() {
        const y = 696;
        this.btnDeal = this.createStoneButton(600, y, 'REPARTIR', 0x3f6212, 0xa3e635, () => this.startDeal());
        this.btnClear = this.createStoneButton(776, y, 'LIMPIAR', 0x7f1d1d, 0xf87171, () => this.clearBet());

        this.btnHit = this.createStoneButton(512, y, 'PEDIR CARTA', 0x075985, 0x38bdf8, () => this.playerHit());
        this.btnStand = this.createStoneButton(688, y, 'PLANTARSE', 0x9a3412, 0xf97316, () => this.playerStand());
        this.btnDouble = this.createStoneButton(864, y, 'DOBLAR x2', 0x5b21b6, 0xc084fc, () => this.playerDouble());

        this.btnNewRound = this.createStoneButton(688, y, 'SIGUIENTE MANO', 0x3f6212, 0xa3e635, () => this.resetForNewRound());
    }

    createStoneButton(x, y, label, fillColor, rimColor, onClick) {
        const container = this.add.container(x, y).setDepth(19);
        const w = 162;
        const h = 42;

        const bg = this.add.graphics();
        bg.fillStyle(fillColor, 0.96);
        bg.fillRoundedRect(-w / 2, -h / 2, w, h, 9);
        bg.lineStyle(3, 0x05080a, 1);
        bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 9);
        bg.lineStyle(1.8, rimColor, 0.9);
        bg.strokeRoundedRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 7);

        const text = this.add.text(0, 0, label, {
            fontFamily: 'Luckiest Guy, cursive',
            fontSize: '16px',
            color: '#ffffff',
            stroke: '#05080a',
            strokeThickness: 4
        }).setOrigin(0.5);

        container.add([bg, text]);
        container.setSize(w, h);
        applyExactContainerBorderGlow(this, container, w, h, 9, onClick, rimColor);

        return {
            container,
            text,
            setEnabled: (enabled) => {
                container.setVisible(enabled);
                if (container.input) container.input.enabled = enabled;
            }
        };
    }

    setupKeyboard() {
        this.input.keyboard.on('keydown-SPACE', () => {
            if (this.gameState === 'PLAYER_TURN') this.playerHit();
        });
        this.input.keyboard.on('keydown-H', () => {
            if (this.gameState === 'PLAYER_TURN') this.playerHit();
        });
        this.input.keyboard.on('keydown-S', () => {
            if (this.gameState === 'PLAYER_TURN') this.playerStand();
        });
        this.input.keyboard.on('keydown-D', () => {
            if (this.gameState === 'PLAYER_TURN' && this.playerHand.length === 2 && this.bankroll >= this.currentBet) {
                this.playerDouble();
            }
        });
        this.input.keyboard.on('keydown-ENTER', () => {
            if (this.gameState === 'BETTING' && this.currentBet >= this.currentCasino.minBet) this.startDeal();
            else if (this.gameState === 'ROUND_OVER') this.resetForNewRound();
        });
        this.input.keyboard.on('keydown-C', () => {
            if (this.gameState === 'BETTING') this.clearBet();
        });
        this.input.keyboard.on('keydown-ESC', () => {
            if (this.rulesModalContainer && this.rulesModalContainer.visible) {
                this.rulesModalContainer.setVisible(false);
            } else if (this.scene.isActive('PauseOverlayScene')) {
                this.scene.stop('PauseOverlayScene');
            } else {
                this.scene.launch('PauseOverlayScene');
            }
        });
    }

    // --- GESTIÓN DE APUESTAS DESDE LAS 5 COLUMNAS DE LA BANDEJA ($5 A $500) ---
    addBet(amount, trayKey = null) {
        if (this.gameState !== 'BETTING') return;
        sounds.init();

        if (this.bankroll < amount) {
            if (this.bankroll < this.currentCasino.minBet && this.currentBet === 0) {
                this.scene.launch('VictoryOverlayScene', {
                    isVictory: false,
                    reasonText: '¡Te quedaste sin fichas suficientes antes de quebrar al Crupier!'
                });
            } else {
                this.updateStatus('¡Saldo insuficiente para agregar esa ficha de la bandeja!', '#f97316');
            }
            return;
        }

        this.bankroll -= amount;
        this.currentBet += amount;

        const keyToInc = trayKey || `c${amount}`;
        if (this.trayCounts[keyToInc] !== undefined) {
            this.trayCounts[keyToInc]++;
        }

        sounds.playChip();
        this.updateHUDValues();
        this.spawnBetChipInCircle(amount);

        if (this.placedChipSprites.length === 1 || Math.random() < 0.35) {
            this.sayDealer('bet', 'idle');
        }

        if (this.currentBet < this.currentCasino.minBet) {
            this.updateStatus(
                `Apuesta actual: $${this.currentBet} (Mínimo requerido: $${this.currentCasino.minBet})`,
                '#fde047'
            );
        } else {
            this.updateStatus('Apuesta lista en el círculo central. Presiona REPARTIR o ENTER.', '#a3e635');
        }
        this.updateButtonStates();
    }

    spawnBetChipInCircle(val) {
        const texKey = [5, 25, 50, 100, 500].includes(val) ? `chip_${val}` : 'chip_50';
        const startXMap = { 5: 64, 25: 140, 50: 216, 100: 292, 500: 368 };
        const startX = startXMap[val] || 216;
        const chip = this.add.image(startX, 580, texKey).setDepth(8).setScale(0.68);

        const targetX = 688 + (Math.random() * 54 - 27);
        const targetY = 505 + (Math.random() * 18 - 9);

        this.tweens.add({
            targets: chip,
            x: targetX,
            y: targetY,
            scale: 0.74,
            duration: 210,
            ease: 'Power2'
        });

        this.placedChipSprites.push(chip);
    }

    clearBet() {
        if (this.gameState !== 'BETTING' || this.currentBet === 0) return;
        sounds.playChip();
        this.bankroll += this.currentBet;
        this.currentBet = 0;
        this.trayCounts = { c5: 0, c25: 0, c50: 0, c100: 0, c500: 0 };

        this.placedChipSprites.forEach(c => c.destroy());
        this.placedChipSprites = [];

        this.updateHUDValues();
        this.updateStatus('Apuesta devuelta a la bandeja de piedra.', '#fde047');
        this.updateButtonStates();
    }

    startDeal() {
        if (this.gameState !== 'BETTING' || this.currentBet < this.currentCasino.minBet) {
            this.updateStatus(`¡La apuesta mínima en este casino es de $${this.currentCasino.minBet}!`, '#f97316');
            return;
        }

        this.previousBet = this.currentBet;
        this.gameState = 'DEALING';
        this.updateButtonStates();
        this.bannerContainer.setVisible(false);

        this.playerHand = [];
        this.dealerHand = [];
        this.dealerHoleCardHidden = true;

        this.playerCardSprites.forEach(c => c.destroy());
        this.dealerCardSprites.forEach(c => c.destroy());
        this.playerCardSprites = [];
        this.dealerCardSprites = [];

        this.dealerScoreBadge.container.setVisible(true);
        this.playerScoreBadge.container.setVisible(true);

        this.sayDealer('deal', 'idle');
        this.updateStatus('Don Putrefacto está repartiendo desde el zapato...', '#fde047');

        this.time.delayedCall(150, () => this.dealCardToPlayer());
        this.time.delayedCall(450, () => this.dealCardToDealer(false));
        this.time.delayedCall(750, () => this.dealCardToPlayer());
        this.time.delayedCall(1050, () => {
            this.dealCardToDealer(true);
            this.time.delayedCall(400, () => this.checkInitialHands());
        });
    }

    dealCardToPlayer(onComplete) {
        const card = this.deck.draw();
        this.playerHand.push(card);
        sounds.playCardDeal();
        this.animateDealerHandDeal();

        const sprite = this.add.image(948, 422, `card_${card.suit}_${card.value}`).setScale(0.84).setDepth(12);
        this.playerCardSprites.push(sprite);

        this.repositionCards(this.playerCardSprites, 688, 608, () => {
            this.updateScoresDisplay();
            if (onComplete) onComplete();
        });
    }

    dealCardToDealer(isHidden, onComplete) {
        const card = this.deck.draw();
        this.dealerHand.push(card);
        sounds.playCardDeal();
        this.animateDealerHandDeal();

        const texture = isHidden ? 'card_back' : `card_${card.suit}_${card.value}`;
        const sprite = this.add.image(948, 422, texture).setScale(0.82).setDepth(11);
        sprite.cardData = card;
        sprite.isHidden = isHidden;
        this.dealerCardSprites.push(sprite);

        this.repositionCards(this.dealerCardSprites, 688, 448, () => {
            this.updateScoresDisplay();
            if (onComplete) onComplete();
        });
    }

    repositionCards(spritesList, centerX, targetY, onComplete) {
        const count = spritesList.length;
        if (count === 0) {
            if (onComplete) onComplete();
            return;
        }
        const spacing = 44;
        const startX = centerX - ((count - 1) * spacing) / 2;

        let done = 0;
        spritesList.forEach((sprite, i) => {
            this.tweens.add({
                targets: sprite,
                x: startX + i * spacing,
                y: targetY,
                duration: 240,
                ease: 'Cubic.easeOut',
                onComplete: () => {
                    done++;
                    if (done === count && onComplete) onComplete();
                }
            });
        });
    }

    checkInitialHands() {
        const pScore = calculateScore(this.playerHand);
        const dScore = calculateScore(this.dealerHand);

        if (pScore.isBlackjack) {
            this.revealDealerHoleCard(() => {
                if (dScore.isBlackjack) this.endRound('PUSH_BLACKJACK');
                else this.endRound('PLAYER_BLACKJACK');
            });
        } else if (dScore.isBlackjack && ['A', '10', 'J', 'Q', 'K'].includes(this.dealerHand[0].value)) {
            this.revealDealerHoleCard(() => this.endRound('DEALER_WIN'));
        } else {
            this.gameState = 'PLAYER_TURN';
            this.updateStatus('Tu turno: ¿PEDIR CARTA, PLANTARSE o DOBLAR?', '#a3e635');
            this.updateButtonStates();
        }
    }

    playerHit() {
        if (this.gameState !== 'PLAYER_TURN') return;
        this.gameState = 'BUSY';
        this.updateButtonStates();
        this.sayDealer('playerHit', 'idle');

        this.dealCardToPlayer(() => {
            const pScore = calculateScore(this.playerHand);
            if (pScore.isBust) {
                this.endRound('PLAYER_BUST');
            } else if (pScore.score === 21) {
                this.playerStand();
            } else {
                this.gameState = 'PLAYER_TURN';
                this.updateButtonStates();
            }
        });
    }

    playerStand() {
        if (this.gameState !== 'PLAYER_TURN' && this.gameState !== 'BUSY') return;
        this.gameState = 'DEALER_TURN';
        this.updateButtonStates();
        this.sayDealer('playerStand', 'idle');
        this.updateStatus('Turno de Don Putrefacto...', '#fde047');

        this.revealDealerHoleCard(() => this.playDealerTurn());
    }

    playerDouble() {
        if (this.gameState !== 'PLAYER_TURN' || this.playerHand.length !== 2) return;
        if (this.bankroll < this.currentBet) {
            this.updateStatus('¡No tienes suficientes fichas para doblar!', '#f97316');
            return;
        }
        sounds.playChip();
        this.bankroll -= this.currentBet;
        const addAmt = this.currentBet;
        this.currentBet *= 2;
        this.spawnBetChipInCircle(addAmt);
        this.updateHUDValues();

        this.gameState = 'BUSY';
        this.updateButtonStates();
        this.sayDealer('playerDouble', 'shock');

        this.dealCardToPlayer(() => {
            const pScore = calculateScore(this.playerHand);
            if (pScore.isBust) this.endRound('PLAYER_BUST');
            else this.playerStand();
        });
    }

    revealDealerHoleCard(onComplete) {
        const hole = this.dealerCardSprites.find(s => s.isHidden);
        if (!hole) {
            if (onComplete) onComplete();
            return;
        }
        sounds.playCardFlip();
        this.animateDealerHandDeal();
        this.dealerHoleCardHidden = false;

        this.tweens.add({
            targets: hole,
            scaleX: 0,
            duration: 130,
            onComplete: () => {
                hole.setTexture(`card_${hole.cardData.suit}_${hole.cardData.value}`);
                hole.isHidden = false;
                this.tweens.add({
                    targets: hole,
                    scaleX: 0.82,
                    duration: 130,
                    onComplete: () => {
                        this.updateScoresDisplay();
                        if (onComplete) onComplete();
                    }
                });
            }
        });
    }

    playDealerTurn() {
        const dScore = calculateScore(this.dealerHand);
        if (dScore.score < 17) {
            this.time.delayedCall(680, () => {
                this.dealCardToDealer(false, () => this.playDealerTurn());
            });
        } else {
            this.time.delayedCall(480, () => this.evaluateOutcome());
        }
    }

    evaluateOutcome() {
        const pScore = calculateScore(this.playerHand).score;
        const dScore = calculateScore(this.dealerHand).score;

        if (dScore > 21) this.endRound('DEALER_BUST');
        else if (pScore > dScore) this.endRound('PLAYER_WIN');
        else if (dScore > pScore) this.endRound('DEALER_WIN');
        else this.endRound('PUSH');
    }

    endRound(result) {
        this.gameState = 'ROUND_OVER';
        this.updateButtonStates();

        let msg = '';
        let color = '#a3e635';

        switch (result) {
            case 'PLAYER_BLACKJACK': {
                const profit = Math.floor(this.currentBet * 1.5);
                const actualDealerLoss = Math.min(this.dealerBankroll, profit);
                this.dealerBankroll = Math.max(0, this.dealerBankroll - actualDealerLoss);
                this.bankroll += this.currentBet + profit;
                this.stats.wins++;
                msg = `¡¡BLACKJACK 21!! CRUPIER PIERDE -$${actualDealerLoss}`;
                color = '#fde047';
                sounds.playBlackjack();
                this.sayDealer('playerBlackjack', 'shock');
                break;
            }

            case 'PLAYER_WIN':
            case 'DEALER_BUST': {
                const profit = this.currentBet;
                const actualDealerLoss = Math.min(this.dealerBankroll, profit);
                this.dealerBankroll = Math.max(0, this.dealerBankroll - actualDealerLoss);
                this.bankroll += this.currentBet * 2;
                this.stats.wins++;
                msg = `¡GANASTE! CRUPIER PIERDE -$${actualDealerLoss}`;
                color = '#a3e635';
                sounds.playWin();
                this.sayDealer('playerWin', 'shock');
                break;
            }

            case 'PUSH':
            case 'PUSH_BLACKJACK':
                msg = 'EMPATE • APUESTA DEVUELTA';
                color = '#38bdf8';
                this.bankroll += this.currentBet;
                this.stats.pushes++;
                sounds.playPush();
                this.sayDealer('push', 'idle');
                break;

            case 'PLAYER_BUST':
                this.dealerBankroll = Math.min(this.dealerMaxBankroll, this.dealerBankroll + this.currentBet);
                this.stats.losses++;
                msg = '¡TE PASASTE DE 21! GANA EL CRUPIER';
                color = '#f97316';
                sounds.playBust();
                this.sayDealer('dealerWin', 'laugh');
                break;

            case 'DEALER_WIN':
                this.dealerBankroll = Math.min(this.dealerMaxBankroll, this.dealerBankroll + this.currentBet);
                this.stats.losses++;
                msg = 'GANA DON PUTREFACTO';
                color = '#f97316';
                sounds.playBust();
                this.sayDealer('dealerWin', 'laugh');
                break;
        }

        this.currentBet = 0;
        this.trayCounts = { c5: 0, c25: 0, c50: 0, c100: 0, c500: 0 };
        this.updateHUDValues();
        this.showBanner(msg, color);

        if (this.dealerBankroll <= 0) {
            const nextId = this.currentCasino.id < CASINO_LEVELS.length ? this.currentCasino.id + 1 : null;
            if (nextId) {
                window.GameState.unlockedCasinoMax = Math.max(window.GameState.unlockedCasinoMax || 1, nextId);
            }

            this.time.delayedCall(1100, () => {
                this.scene.launch('VictoryOverlayScene', {
                    isVictory: true,
                    nextCasinoId: nextId,
                    reasonText: nextId
                        ? `¡Dejaste al Crupier con $0! Pasas al Casino ${nextId}.`
                        : '¡Dejaste a Don Putrefacto con $0 en la Catedral Final! ¡Eres el Rey!'
                });
            });
        } else if (this.bankroll < this.currentCasino.minBet) {
            this.time.delayedCall(1100, () => {
                this.scene.launch('VictoryOverlayScene', {
                    isVictory: false,
                    nextCasinoId: null,
                    reasonText: `Te quedaste sin fichas ($${this.bankroll}) y al Crupier aún le quedan $${this.dealerBankroll}.`
                });
            });
        }
    }

    showBanner(msg, color) {
        this.bannerText.setText(msg);
        this.bannerText.setColor(color);
        this.bannerContainer.setAlpha(0).setVisible(true);

        this.tweens.add({
            targets: this.bannerContainer,
            alpha: 1,
            duration: 200,
            ease: 'Linear'
        });
    }

    resetForNewRound() {
        sounds.playChip();
        this.bannerContainer.setVisible(false);

        this.playerCardSprites.forEach(c => c.destroy());
        this.dealerCardSprites.forEach(c => c.destroy());
        this.playerCardSprites = [];
        this.dealerCardSprites = [];
        this.playerHand = [];
        this.dealerHand = [];

        this.placedChipSprites.forEach(c => c.destroy());
        this.placedChipSprites = [];

        this.dealerScoreBadge.container.setVisible(false);
        this.playerScoreBadge.container.setVisible(false);

        this.gameState = 'BETTING';
        if (this.previousBet >= this.currentCasino.minBet && this.bankroll >= this.previousBet) {
            this.addBet(this.previousBet);
        } else {
            this.updateStatus(
                `Elige fichas de $5 a $500 en la bandeja de piedra (Mín: $${this.currentCasino.minBet}).`,
                '#a3e635'
            );
        }
        this.updateButtonStates();
    }

    creditChips(amount, packageName = 'Recarga') {
        this.bankroll += amount;
        this.updateHUDValues();
        this.showBanner(`¡+${amount.toLocaleString()} FICHAS!`, '#a3e635');
        sounds.playBlackjack();
        this.updateStatus(`${packageName} acreditado.`, '#a3e635');
        if (this.gameState === 'ROUND_OVER') this.resetForNewRound();
        else this.updateButtonStates();
    }

    updateScoresDisplay() {
        if (this.dealerHand.length > 0) {
            if (this.dealerHoleCardHidden && this.dealerHand.length >= 2) {
                const firstVal = calculateScore([this.dealerHand[0]]).score;
                this.dealerScoreBadge.text.setText(`Putrefacto: ${firstVal} + ?`);
            } else {
                const dScore = calculateScore(this.dealerHand);
                this.dealerScoreBadge.text.setText(`Putrefacto: ${dScore.score}`);
            }
        }
        if (this.playerHand.length > 0) {
            const pScore = calculateScore(this.playerHand);
            if (pScore.isSoft && pScore.score <= 21 && pScore.score - 10 > 0) {
                this.playerScoreBadge.text.setText(`Tu Mano: ${pScore.score - 10} / ${pScore.score}`);
            } else {
                this.playerScoreBadge.text.setText(`Tu Mano: ${pScore.score}`);
            }
        }
    }

    updateHUDValues() {
        this.txtBankroll.setText(`TU SALDO: $${this.bankroll}`);
        this.txtDealerBankroll.setText(`BÓVEDA CRUPIER: $${this.dealerBankroll} / $${this.dealerMaxBankroll}`);
        this.drawDealerHealthBar();
        this.txtCurrentBet.setText(`APUESTA: $${this.currentBet}`);

        if (this.trayCounterTexts) {
            Object.keys(this.trayCounterTexts).forEach(k => {
                this.trayCounterTexts[k].setText(String(this.trayCounts[k] || 0));
            });
        }
    }

    updateStatus(msg, color = '#a3e635') {
        this.txtStatus.setText(msg);
        this.txtStatus.setColor(color);
    }

    updateButtonStates() {
        const isBetting = this.gameState === 'BETTING';
        const isPlayerTurn = this.gameState === 'PLAYER_TURN';
        const isRoundOver = this.gameState === 'ROUND_OVER';

        this.btnDeal.setEnabled(isBetting && this.currentBet >= this.currentCasino.minBet);
        this.btnClear.setEnabled(isBetting && this.currentBet > 0);

        this.btnHit.setEnabled(isPlayerTurn);
        this.btnStand.setEnabled(isPlayerTurn);
        this.btnDouble.setEnabled(isPlayerTurn && this.playerHand.length === 2 && this.bankroll >= this.currentBet);

        this.btnNewRound.setEnabled(isRoundOver);
    }
}

// ============================================================================
// 15. INICIALIZACIÓN DEL MOTOR PHASER (1376x768 WIDESCREEN)
// ============================================================================
const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: 1376,
    height: 768,
    backgroundColor: '#000000',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        parent: 'game-container',
        width: 1376,
        height: 768
    },
    scene: [
        BootLoadingScene,
        MainMenuScene,
        BlockCinematicScene,
        CasinoMapScene,
        WorkInProgressScene,
        BlackjackScene,
        PauseOverlayScene,
        OptionsOverlayScene,
        VictoryOverlayScene
    ]
};

window.addEventListener('load', () => {
    window.phaserGame = new Phaser.Game(config);
});
