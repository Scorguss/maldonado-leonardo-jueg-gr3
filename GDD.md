# 💀♠ GAME DESIGN DOCUMENT (GDD) — *RIP & DEAL: EL TRONO DEL BLACKJACK 21*

> **Documento Oficial de Producción («Biblia de Diseño») — Examen de Juegos Interactivos (ISWD823 - GR3)**  
> **Institución:** Escuela Politécnica Nacional (EPN) · Facultad de Ingeniería de Sistemas  
> **Versión del Documento:** `v2.0.0 — Edición Final de Producción` · **Fecha:** Noviembre 2026  
> **Enlaces en Producción:**  
> - 🏰 **Escaparate Oficial (GitHub Pages):** [https://scorguss.github.io/maldonado-leonardo-jueg-gr3/](https://scorguss.github.io/maldonado-leonardo-jueg-gr3/)  
> - 🎮 **Build Jugable HTML5 (Canvas Phaser):** [https://scorguss.github.io/maldonado-leonardo-jueg-gr3/juego/](https://scorguss.github.io/maldonado-leonardo-jueg-gr3/juego/)  
> - 🚀 **Repositorio & CI/CD (GitHub):** [https://github.com/Scorguss/maldonado-leonardo-jueg-gr3](https://github.com/Scorguss/maldonado-leonardo-jueg-gr3)

---

## 📑 ÍNDICE GENERAL DEL DOCUMENTO

1. [Portada y Ficha Técnica (High Concept)](#1-portada-y-ficha-técnica-high-concept)
2. [Pilares de Diseño y Experiencia (Enfoque MDA)](#2-pilares-de-diseño-y-experiencia-enfoque-mda)
3. [Core Loop (Bucle Principal) y Mecánicas](#3-core-loop-bucle-principal-y-mecánicas)
4. [Narrativa, Mundo y Personajes](#4-narrativa-mundo-y-personajes)
5. [Diseño de Niveles y Progresión](#5-diseño-de-niveles-y-progresión)
6. [Dirección de Arte, Audio y UI/UX](#6-dirección-de-arte-audio-y-uiux)
7. [Alcance Técnico y Plan de Producción (MVP / MoSCoW)](#7-alcance-técnico-y-plan-de-producción-mvp--moscow)

---

## 1. Portada y Ficha Técnica (High Concept)

![Portada Oficial RIP & Deal](assets/screen_inicio.png)

### 1.1. Ficha Técnica del Proyecto

| Atributo | Especificación Oficial de Producción |
| :--- | :--- |
| **Título del Proyecto** | **RIP & Deal — Blackjack 21: Edición Apocalipsis Zombi** |
| **Estudio / Equipo** | **Scorguss Undead Studio** (Modalidad Individual — EPN ISWD823 GR3) |
| **Integrante y Roles** | **Leonardo Maldonado** — *Game Designer, Lead Programmer (Phaser 3 / Canvas 2D), Technical Artist, Audio Synthesizer (Web Audio API) & DevOps (CI/CD)* |
| **Género** | Estrategia de Cartas de Casino / Duelo de Probabilidad y Gestión de Capital (*Deck-Betting Strategy / Blackjack 21*) |
| **Plataforma Objetivo** | **Web Navegador (HTML5 / WebGL2)** en resolución panorámica `1376 × 768` (16:9), desplegado en **GitHub Pages** e **Itch.io** |
| **Público Objetivo** | **Jóvenes y Adultos (14 a 35 años)** aficionados a juegos de estrategia ligera, humor negro estilo *Plants vs. Zombies* / *Grim Fandango*, y estudiantes que buscan entrenar cálculo mental rápido y toma de decisiones bajo incertidumbre. |
| **Clasificación Creativa** | **ESRB / PEGI `Z-21` (*Zombies & Mortales*):** Humor negro esquelético, sarcasmo de ultratumba y apuestas 100% ficticias sin dinero real (con parodia ética anti-ludopatía). |
| **Estilo Visual** | **Cómic Oscuro Ilustrado 2D + Rigging Procedural en Canvas:** Contornos de tinta gruesa, sombreado *halftone*, iluminación neón de cripta y animación esquelética articulada en primera persona. |

### 1.2. Elevator Pitch (3 Líneas)
> **«*RIP & Deal* es un juego de estrategia y Blackjack 21 en primera persona donde, tras un apocalipsis que convirtió a la humanidad en zombies demasiado perezosos para pensar, desafías al sarcástico crupier esquelético *Don Putrefacto* a lo largo de 5 casinos subterráneos del Río Estigio, usando cálculo mental rápido, probabilidad y apuestas desde \$5 hasta \$500 para dejar su banca exactamente en \$0 antes de perder tus últimos cartílagos.»**

---

## 2. Pilares de Diseño y Experiencia (Enfoque MDA)

El diseño de **RIP & Deal** se fundamenta en el marco **MDA (*Mechanics → Dynamics → Aesthetics*)**, asegurando que cada regla matemática del código refuerce la atmósfera de un casino clandestino de muertos vivientes.

```mermaid
flowchart LR
    M["⚙️ MECHANICS (Reglas)\n• Suma modular hasta 21 (As = 1 u 11)\n• Fichas de $5 a $500 en bandeja de piedra\n• Crupier determinista (Pide ≤16, Planta ≥17)\n• Meta de nivel: Banca del Crupier = $0"]
    D["🔄 DYNAMICS (Comportamiento)\n• Cálculo de riesgo de quiebra (Bust) vs. Doblar (2x)\n• Presión financiera entre tu saldo y el del Crupier\n• Duelo psicológico con respuestas de voz del Crupier"]
    A["🎭 AESTHETICS (Emoción)\n• Tensión táctica en cada volteo de carta\n• Humor negro y carisma de ultratumba\n• Sensación de dominio y conquista progresiva"]
    M ==> D ==> A
```

### 2.1. Los 3 Pilares Innegociables de Diseño

1. **Pilar 1 — Tensión Matemática Accesible («Pensar Duele, pero Paga 3 a 2»):**
   - El juego elimina reglas barrocas innecesarias y concentra toda la profundidad táctica en decisiones de alto impacto cada 5 segundos: **Pedir (`Hit`)**, **Plantarse (`Stand`)** o **Doblar Apuesta (`Double Down`)**, premiando el cálculo mental ágil de manos blandas (*As = 11*) y duras (*As = 1*).
2. **Pilar 2 — Duelo de Banca a Suma Cero («Desplumar al Crupier hasta el Último Centavo»):**
   - A diferencia de un simulador de casino infinito sin meta, aquí cada nivel es un **combate contra un Jefe con barra de vida financiera**: cada dólar que ganas sale directamente del bolsillo de **Don Putrefacto** (`dealerBankroll`), y solo desbloqueas el siguiente casino del mapa cuando lo dejas en **`$0`**.
3. **Pilar 3 — Mesa Viva en Primera Persona e Interfaz Fiel («Cero Desplazamientos, Tactilidad Total»):**
   - El jugador siente que está sentado físicamente frente a la mesa: selecciona fichas talladas en una bandeja de piedra con contadores LED reales, consulta el grimorio físico **`REGLAS`** sobre el paño, observa la mandíbula y falanges articuladas del crupier al hablar y repartir, y recibe retroalimentación visual mediante **iluminación exacta sobre el polígono del contorno de cada botón** sin deformar ni desplazar la interfaz artística.

### 2.2. Estética y Emoción Buscada (*Aesthetics — Taxonomía de LeBlanc*)
- **Desafío (*Challenge*) y Dominio:** Satisfacción intelectual al leer la carta descubierta del crupier, doblar la apuesta con un `11` y acertar un `10` para vaciar la banca del nivel.
- **Humor Negro y Fantasía (*Fantasy*):** Sumergirse en una comedia macabra donde un esqueleto con sombrero de pluma roja se burla de tus malas rachas con más de 40 líneas de diálogo contextuales y voz sintetizada.
- **Progresión Tangible (*Progression*):** Ver cómo la barca caronte navega por el Río Estigio desbloqueando casinos con tapices de mesa cada vez más opulentos, desde el lodo verde de *El Ataúd Dorado* hasta la filigrana carmesí del *Trono del Rey Lich*.

---

## 3. Core Loop (Bucle Principal) y Mecánicas

### 3.1. Diagrama del Core Loop (Segundo a Segundo y Minuto a Minuto)

```mermaid
flowchart TD
    subgraph MICRO["⏱️ BUCLE MICRO (Mano de Blackjack: 15 - 30 segundos)"]
        S1["1. EVALUAR Y APOSTAR\nElegir fichas ($5, $25, $50, $100, $500)\nen la Bandeja de Piedra según la banca rival"]
        S2["2. REPARTO ARTICULADO\nDon Putrefacto reparte 2 cartas al jugador\ny 2 a la banca (1 visible + 1 oculta)"]
        S3["3. DECISIÓN TÁCTICA\nCalcular suma (As = 1/11) y elegir:\nPEDIR (Hit) • PLANTARSE (Stand) • DOBLAR (2x)"]
        S4["4. RESOLUCIÓN DEL CRUPIER\nVolteo 3D de carta oculta. El Crupier pide\nobligatoriamente con ≤16 y se planta en ≥17"]
        S5["5. TRANSFERENCIA DE BANCA\nLiquidación de fichas: lo que gana el jugador\nse resta de la Banca del Crupier"]
        S1 --> S2 --> S3 --> S4 --> S5
    end

    subgraph MACRO["🗺️ BUCLE MACRO (Progresión de Campaña: 5 Casinos)"]
        M1{"¿Banca del Crupier\nllegó a $0?"}
        M2["🏆 VICTORIA DE NIVEL\nPantalla de Victoria + Desbloqueo\ndel siguiente Casino en el Mapa"]
        M3["⛵ VIAJE POR EL RÍO ESTIGIO\nNuevo Casino con mayor Banca ($250 → $1500)\ny nuevo Tapiz de Mesa exclusivo"]
        M1 -- "No (Sigue con fondos)" --> S1
        M1 -- "Sí ($0)" --> M2 --> M3 --> S1
    end

    S5 --> M1
```

---

### 3.2. Tabla de Mecánicas Principales

| Mecánica | Control / Input | Descripción y Regla Matemática en Código | Feedback Visual, Sonoro y Narrativo al Jugador |
| :--- | :--- | :--- | :--- |
| **Selección y Apilado de Fichas** | **Clic Izquierdo** sobre cualquiera de los 5 carriles de la Bandeja de Piedra (`$5`, `$25`, `$50`, `$100`, `$500`) | Suma la denominación elegida a `currentBet` y la descuenta de `playerBankroll`. Requiere `playerBankroll >= valor`. Límite máximo de fichas físicas visibles en el círculo central: 18 fichas apiladas. | • **Visual:** Una ficha vuela con interpolación (`Cubic.easeOut`) al círculo central del tapiz; el contador LED verde (`00-99`) del carril correspondiente incrementa.<br>• **Audio:** Sonido metálico/cerámico `playChip()` (`1850 Hz → 720 Hz`).<br>• **Crupier:** Si apuestas `$100` o `$500`, Don Putrefacto abre la mandíbula y suelta una frase de apuesta alta (`highBet`). |
| **Limpiar Apuesta (*Clear Bet*)** | **Clic** en botón `LIMPIAR` o tecla <kbd>C</kbd> (solo en fase `BETTING`) | Devuelve íntegro el monto de `currentBet` al saldo del jugador (`playerBankroll += currentBet`), reinicia `currentBet = 0` y pone los 5 contadores LED de la bandeja de piedra en `0`. | • **Visual:** Las fichas del círculo central se desvanecen con animación de escala inversa.<br>• **Audio:** Clack de piedra grave `playStoneClack(0.85)`. |
| **Reparto Inicial (*Deal*)** | **Clic** en el Mazo Central, botón `REPARTIR` o tecla <kbd>ENTER</kbd> | Requiere `currentBet > 0`. Baraja el mazo de 52 cartas (algoritmo *Fisher-Yates* cuando quedan `< 15` cartas) y reparte 4 cartas alternadas con `260 ms` de intervalo: 2 descubiertas al jugador, 1 descubierta y 1 boca abajo (`card_back`) al Crupier. | • **Visual:** La mano derecha esquelética del Crupier (`dealer_rig_hand_right`) se desplaza hacia el sabot y lanza cada carta rotando hasta su posición.<br>• **Audio:** Ruido blanco filtrado `playCardDeal()` en cada carta.<br>• **Regla Instantánea:** Si el jugador suma **21 con 2 cartas**, se evalúa *Blackjack Natural* de inmediato. |
| **Pedir Carta (*Hit*)** | **Clic** en botón `PEDIR` o teclas <kbd>ESPACIO</kbd> / <kbd>H</kbd> | Extrae 1 carta adicional del mazo para la mano del jugador. Recalcula el puntaje óptimo convirtiendo cada `As` de `11` a `1` siempre que `score > 21`. Si tras ajustar ases el total supera `21`, declara **Quiebra (*Bust*)** inmediata. | • **Visual:** Animación de brazo del crupier + vuelo de carta + actualización del marcador flotante `TU MANO: X`.<br>• **Si llega a 21 exactos:** Pasa automáticamente el turno al Crupier (`stand()`).<br>• **Si se pasa de 21 (*Bust*):** Sello rojo `¡TE PASASTE!`, sonido grave `playLose()` y burla del Crupier. |
| **Plantarse (*Stand*)** | **Clic** en botón `PLANTARSE` o tecla <kbd>S</kbd> | Cierra la mano del jugador con su puntuación actual y transfiere el turno a la inteligencia determinista de **Don Putrefacto** (`STATE_DEALER_TURN`). | • **Visual:** Giro 3D (`scaleX: 1 → 0 → 1`) que revela la carta oculta del Crupier.<br>• **IA del Crupier:** Mientras `dealerScore < 17`, el Crupier pide cartas cada `720 ms`. Al alcanzar `>= 17`, se planta y compara totales. |
| **Doblar Apuesta (*Double Down*)** | **Clic** en botón `DOBLAR` o tecla <kbd>D</kbd> | Disponible **únicamente con las 2 primeras cartas** y si `playerBankroll >= currentBet`. Duplica la apuesta en mesa (`currentBet *= 2`), reparte **exactamente 1 carta adicional** al jugador y fuerza `Plantarse` automáticamente. | • **Visual:** Vuela una segunda pila de fichas al círculo central, actualiza contadores LED y lanza la carta decisiva con destello dorado.<br>• **Audio:** Doble sonido de ficha + voz entusiasta del Crupier. |
| **Consulta del Grimorio de Reglas** | **Clic** sobre el libro físico **`REGLAS`** en la esquina inferior derecha de la mesa | Abre o cierra en cualquier momento un pergamino modal superpuesto dentro del canvas con el resumen de valores de cartas, pago 3 a 2 y condición de victoria del nivel sin perder el estado de la mano. | • **Visual:** Iluminación de contorno verde neón alrededor del libro + despliegue de pergamino oscuro con tipografía gótica.<br>• **Audio:** Sonido de página/piedra `playStoneClack(1.1)`. |
| **Iluminación Exacta de Contornos UI** | **Cursor sobre cualquier botón** (*Hover*) | Traza dinámicamente un polígono luminoso (`Phaser.BlendModes.ADD`) sobre los vértices exactos del botón (`strokePoints`), prohibiendo desplazamientos, escalados o rotaciones que desfasen el arte base. | • **Visual:** Doble trazo de neón (`5px` color lima/oro al 35% + `2px` blanco al 85%) que sigue milimétricamente la silueta del botón.<br>• **Audio:** Micro-clack táctil al entrar al área del polígono. |

---

### 3.3. Reglas de Liquidación, Condiciones de Victoria y Derrota

#### 📊 Tabla de Pagos y Transferencia de Banca (Economía de Suma Cero)

En cada mano con apuesta $B$ (`currentBet`):

| Resultado de la Mano | Condición Matemática | Efecto en Saldo del Jugador (`playerBankroll`) | Efecto en Banca del Crupier (`dealerBankroll`) |
| :--- | :--- | :--- | :--- |
| **⚡ Blackjack Natural** | Jugador suma `21` con sus 2 primeras cartas y el Crupier no tiene `21` natural | Recupera $B$ + Gana $\lfloor 1.5 \times B \rfloor$ (Pago **3 a 2**) | Pierde $\lfloor 1.5 \times B \rfloor$ (`max(0, banca - 1.5B)`) |
| **🏆 Victoria Estándar** | `playerScore <= 21` y (`dealerScore > 21` o `playerScore > dealerScore`) | Recupera $B$ + Gana $+B$ (Pago **1 a 1**) | Pierde $-B$ (`max(0, banca - B)`) |
| **🤝 Empate (*Push*)** | `playerScore == dealerScore` (ambos `<= 21`) | Recupera su apuesta $B$ intacta (`±$0`) | Sin cambios (`±$0`) |
| **💀 Derrota / Quiebra (*Bust*)** | `playerScore > 21` o (`dealerScore <= 21` y `dealerScore > playerScore`) | Pierde la apuesta $B$ (ya descontada al apostar) | Gana $+B$ (`banca + B`) |

#### 🏁 Condiciones de Victoria y Derrota de Nivel

- **🏆 Condición de Victoria de Nivel (*Level Clear*):**
  - Se alcanza en el instante en que **`dealerBankroll === 0`** (dejas a Don Putrefacto sin un solo centavo en ese casino).
  - **Consecuencia:** Se lanza `VictoryOverlayScene` con la ilustración dedicada [assets/screen_victoria_only.png](assets/screen_victoria_only.png), se incrementa `unlockedCasinoMax` en `localStorage` (`rip_deal_save_v3`), y el botón **`CONTINUAR`** lleva al Mapa del Río Estigio con el siguiente Casino desbloqueado.
- **💀 Condición de Derrota (*Game Over / Bancarrota*):**
  - Se produce cuando al terminar una mano **`playerBankroll < 5`** (no alcanza ni para la ficha mínima de `$5`) y `currentBet === 0`.
  - **Consecuencia y Recuperación (*Respawn Financiero*):**
    1. Se despliega la pantalla de derrota dedicada [assets/screen_derrota_only.png](assets/screen_derrota_only.png) donde el jugador puede elegir **`REINTENTAR`** (reinicia el nivel actual con una banca fresca de `$1,000` y restaura la banca inicial del Crupier) o **`SALIR`** al mapa/menú.
    2. Adicionalmente, durante la partida está disponible el botón satírico **`+ FICHAS`** que abre la *Tienda Post-Mortem de Emergencia*, permitiendo pedir una limosna gratuita de `+$200` o usar una tarjeta zombi autocompletada de broma para continuar practicando.

---

## 4. Narrativa, Mundo y Personajes

### 4.1. Premisa y Contexto del Mundo (2 Párrafos)

El apocalipsis zombi finalmente ocurrió y fue un éxito rotundo: en cuestión de meses, toda la humanidad fue mordida y transformada en muertos vivientes. Sin embargo, nadie en las películas de terror advirtió sobre lo que vendría el día después. Sin un solo humano vivo que perseguir ni cerebros frescos que cazar, la inmortalidad en las criptas se convirtió en un aburrimiento insoportable. Buscando algo que agitara sus corazones secos, las hordas reabrieron los casinos subterráneos a orillas del **Río Estigio**.

Al principio intentaron jugar a las máquinas tragamonedas de frutas (*Suerte & Fruta*), pero sus 24 luces LED parpadeantes les provocaban cortocircuitos cerebrales y un zombi llamado *Roko* se comió los cables creyendo que eran lombrices luminosas, dejando las tragamonedas en hibernación indefinida. También descartaron el Póker (porque se les caían las caras al intentar fingir un *poker face*) y el Ajedrez (porque a los zombies **no les gusta pensar demasiado**). Así, el **Blackjack 21** fue coronado por unanimidad como el deporte rey del posapocalipsis: un juego rápido, visceral y directo donde solo hace falta contar hasta 21 con los dedos que aún les quedan pegados a la mano.

![Cinemática Estilo The Witcher — Capítulo IV: El Rey es el 21](assets/story_4.png)

---

### 4.2. Personajes, Jefe de Banca y Entidades del Casino

| Entidad / Personaje | Rol en el Juego | Motivación Narrativa | Comportamiento, Patrones y Habilidades en el Motor (`game.js`) |
| :--- | :--- | :--- | :--- |
| **El Apostador No-Muerto** *(Jugador en 1.ª Persona)* | Protagonista Jugable | Destronar a los 5 casinos clandestinos del Río Estigio usando la única neurona funcional que conservó tras la infección. | • Controla la gestión de banca inicial (`$1,000`) mediante las 5 denominaciones de fichas (`$5` a `$500`).<br>• Ejecuta las acciones de `Pedir`, `Plantarse`, `Doblar` y `Limpiar`.<br>• Su progreso de casinos desbloqueados persiste en `localStorage`. |
| **Don Putrefacto** *(El Crupier Eterno)* | **Jefe Principal / Rival de Mesa** (NPC Articulado) | Antiguo magnate del azar que se niega a entregar el monopolio del Río Estigio; busca desplumar a cada zombi que se sienta en su mesa. | • **Rigging Procedural en 6 Piezas:** Torso con costillas y abrigo de piel (`dealer_rig_torso`), cráneo anatómico (`dealer_rig_skull`), mandíbula articulada (`dealer_rig_jaw`), sombrero con pluma roja (`dealer_rig_hat`) y manos esqueléticas derecha/izquierda (`dealer_rig_hand_right/left`).<br>• **Patrón de IA Determinista:** Revela su carta oculta al terminar el turno del jugador; pide carta cada `720 ms` siempre que su suma sea `<= 16` y se planta obligatoriamente en `>= 17`.<br>• **Sistema de Diálogo Reactivo (`DEALER_QUOTES`):** Dispara frases sarcásticas sincronizadas con el movimiento vertical de su mandíbula y voz sintetizada FM en 10 estados: `welcome`, `betting`, `highBet`, `dealing`, `playerHit`, `playerBust`, `blackjack`, `dealerWin`, `dealerLose` y `push`. |
| **Larry «Cerebro Lento»** | Apostador Veterano (Lore / Crónicas) | Ex-contador público antes del colapso; busca demostrar que la estadística vence a la suerte. | • Representa la estrategia conservadora y el cálculo de probabilidades cuando la carta visible del Crupier es baja (`4`, `5` o `6`). |
| **Roko «Mandíbula Floja»** | Apostador Berserker (Lore / Crónicas) | Responsable de comerse los cables de la máquina de frutas; adicto al riesgo extremo. | • Personifica la mecánica de **Doblar Apuesta (*Double Down*)** y el uso agresivo de fichas de `$100` y `$500`. |
| **Siluetas de Zombies del Salón** | Ambientación Dinámica de Fondo | Muertos vivientes apostando en las 4 mesas secundarias del salón subterráneo. | • Animados mediante *tweens* sinusoidales asíncronos en el fondo del salón (`BlackjackScene`), aportando profundidad atmosférica sin distraer de la lectura de cartas. |

---

## 5. Diseño de Niveles y Progresión

### 5.1. Estructura de los 5 Niveles (Ruta de Casinos del Río Estigio)

El juego consta de **5 Niveles Progresivos (Casinos)** conectados a través del **Mapa del Río Estigio** (`CasinoMapScene`). Al iniciar una nueva partida, solo el **Casino 1** está abierto (`unlockedCasinoMax = 1`); los Casinos 2 al 5 aparecen encadenados con candados metálicos.

![Mapa de Progresión de los 5 Casinos](assets/screen_mapa.png)

| Nivel / Casino | Nombre del Escenario | Banca del Crupier (`dealerBankroll`) | Diseño Exclusivo de Tapiz de Mesa (`tablePattern`) | Reto y Curva de Dificultad |
| :---: | :--- | :---: | :--- | :--- |
| **Nivel 1** | **Casino I: *El Ataúd Dorado*** | **`$250`** | **Verde Esmeralda de Cripta (`#3B8C75`)** con ribete lima tóxico (`#B8E866`) y entramado de ondas del río (`crypt_waves`). | **Nivel Introductorio:** Banca rival baja (`$250`). Permite al jugador familiarizarse con la bandeja de fichas (`$5`–`$50`) y vencer al Crupier en 3 a 5 manos ganadoras. |
| **Nivel 2** | **Casino II: *La Ruleta Podrida*** | **`$400`** | **Verde Musgo de Taberna (`#4D6B3C`)** con costuras amarillas (`#D7F266`) y tramado de rombos de cantina (`tavern_diamonds`). | **Transición Táctica:** Incrementa la banca del Crupier un `+60%`. Exige aprender cuándo plantarse frente a figuras del Crupier para no diluir el capital propio. |
| **Nivel 3** | **Casino III: *Feria del Hoyo Negro*** | **`$600`** | **Púrpura Real de Carpa (`#3C2E6B`)** con neón magenta (`#F066FF`) y franjas radiales de circo (`circus_stripes`). | **Dominio del *Double Down*:** Con `$600` de banca rival, las apuestas pequeñas de `$5` son demasiado lentas; el jugador debe identificar manos de `10` u `11` para **Doblar Apuesta** y usar fichas de `$100`. |
| **Nivel 4** | **Casino IV: *Búnker del Colmillo*** | **`$900`** | **Carbón y Brasas de Convoy (`#5C261A`)** con borde naranja fuego (`#FF944D`), huellas de neumáticos y anillos ígneos (`convoy_flames`). | **Resistencia de Alto Riesgo:** La banca del Crupier casi iguala la banca inicial del jugador (`$900` vs `$1,000`). Un par de apuestas de `$500` mal calculadas llevan a la bancarrota. |
| **Nivel 5** | **Casino V: *Trono del Rey Lich*** | **`$1,500`** | **Carmesí Imperial y Oro (`#6B1426`)** con filigrana dorada (`#FFD966`) y rosetón gótico de catedral (`cathedral_rose`). | **Jefe Final de Campaña:** Don Putrefacto supera en capital inicial al jugador (`$1,500` vs `$1,000`). Requiere encadenar lecturas óptimas de probabilidad, gestión estricta de fichas de `$100`/`$500` y aprovechar cada *Blackjack Natural* (pago 3 a 2). |

---

### 5.2. Curva de Dificultad Matemática

$$
\text{Ratio de Presión Financiera } (R_n) = \frac{\text{Banca Inicial del Crupier en Nivel } n}{\text{Banca Inicial del Jugador } (\$1000)}
$$

- **Nivel 1:** $R_1 = 250 / 1000 = \mathbf{0.25}$ *(Ventaja amplia de capital para el jugador — Aprendizaje seguro)*.
- **Nivel 2:** $R_2 = 400 / 1000 = \mathbf{0.40}$ *(Duelo equilibrado de corto alcance)*.
- **Nivel 3:** $R_3 = 600 / 1000 = \mathbf{0.60}$ *(Exige apuestas medias y uso de Doblar)*.
- **Nivel 4:** $R_4 = 900 / 1000 = \mathbf{0.90}$ *(Paridad casi total de bancas)*.
- **Nivel 5:** $R_5 = 1500 / 1000 = \mathbf{1.50}$ *(Desventaja de capital: el Crupier tiene 50% más fondos que el jugador)*.

---

### 5.3. Mapa Conceptual / Esquema Espacial del Nivel (*Greybox* de la Mesa en 1.ª Persona — `1376 × 768`)

```mermaid
flowchart TB
    subgraph VIEWPORT["🖥️ LIENZO WIDESCREEN PHASER (1376 × 768 px)"]
        direction TB
        subgraph TOP_BAR["BARRA SUPERIOR HUD (Y: 0 - 70 px)"]
            H1["[⬅ MAPA]  [CASINO N: NOMBRE DEL NIVEL]"]
            H2["[💀 BANCA CRUPIER: $250 - $1500 (META: $0)]"]
            H3["[💰 TU SALDO: $1000]  [+ FICHAS]  [⚙ PAUSA]"]
        end

        subgraph HALL_BG["FONDO DEL SALÓN Y JEFE ARTICULADO (Y: 70 - 410 px)"]
            B1["Pilares de Piedra + Friso Neón + 4 Mesas Secundarias con Zombies"]
            B2["🎩 DON PUTREFACTO (X: 688, Y: 250)\nSombrero Pluma Roja + Cráneo + Mandíbula Móvil + Costillas\n💬 Globo de Diálogo Dinámico (X: 980, Y: 170)"]
            B3["🦴 Mano Derecha (Reparte)  |  🦴 Mano Izquierda (Reposo/Fichas)"]
        end

        subgraph TABLE_FELT["ARCO DE MESA EN 1.ª PERSONA — TAPIZ NIVEL 1..5 (Y: 410 - 768 px)"]
            T1["🃏 ZONA DE CARTAS DEL CRUPIER (X: 688, Y: 435)\nMarcador: CRUPIER: ? / X"]
            T2["🎴 MAZO CENTRAL\nClick para Repartir\n(X: 435, Y: 465)"]
            T3["⭕ CÍRCULO CENTRAL DE APUESTA (X: 688, Y: 535)\nPila de Fichas Apostadas + Etiqueta APUESTA: $X"]
            T4["📦 SABOT ACRÍLICO 3D\nDispensador de Cartas\n(X: 948, Y: 448)"]
            T5["🂡 ZONA DE CARTAS DEL JUGADOR (X: 688, Y: 625)\nMarcador: TU MANO: X"]
            T6["🪨 BANDEJA DE PIEDRA 5 FICHAS (X: 175, Y: 635)\n[$5] [$25] [$50] [$100] [$500]\n[0]   [0]   [0]    [0]    [0] (Contadores LED)"]
            T7["🎮 BOTONERA DE ACCIÓN (X: 688, Y: 725)\n[PEDIR] [PLANTARSE] [DOBLAR] [LIMPIAR] [REPARTIR]"]
            T8["📖 GRIMORIO 'REGLAS'\nClick: Manual Modal\n(X: 1055, Y: 635)"]
        end
    end
```

---

## 6. Dirección de Arte, Audio y UI/UX

### 6.1. Dirección de Arte y Paleta Cromática

- **Estilo Visual:** Ilustración 2D de **Cómic Gótico-Apocalíptico** inspirada en la expresividad de *Plants vs. Zombies 1*, los fondos narrativos de *The Witcher* y la interfaz de salón subterráneo en primera persona. Combina **artes maestros en alta resolución (`1376 × 768`)** con **generación procedural en Canvas 2D (`AssetFactory`)** para garantizar nitidez absoluta en cartas, fichas, tapices de mesa y piezas anatómicas articuladas del Crupier.

#### 🎨 Paleta de Colores Principal

| Muestra / Rol Cromático | Código HEX | Uso en el Videojuego |
| :--- | :---: | :--- |
| 🌑 **Negro Abismo de Cripta** | `#061014` / `#0D1B22` | Fondos de mampostería subterránea, viñetas de sombra y contornos de tinta gruesa. |
| 🟢 **Verde Esmeralda / Lima Neón** | `#3B8C75` / `#9EF01A` | Tapiz base del Casino 1, iluminación exacta de bordes de botones (*hover*), luces de techo y contadores LED de la bandeja de piedra. |
| 🦴 **Marfil Hueso Envejecido** | `#E8DFC8` / `#C7BBA0` | Cráneo, mandíbula, costillas y falanges articuladas de Don Putrefacto, así como el papel envejecido de la baraja de 52 cartas. |
| 🩸 **Carmesí Sangre / Pluma Real** | `#B91C2C` / `#6B1426` | Pluma y cinta del sombrero del Crupier, ojos brillantes en las cuencas, ficha de `$5`/`$500` y tapiz final del *Trono del Rey Lich*. |
| 👑 **Oro Imperial Post-Mortem** | `#F8B700` / `#D4AF37` | Corbata del Crupier, marcos de victoria, ribetes del Casino 5 y tipografía de títulos principales. |

#### 🖼️ Moodboard / Referencias Visuales Integradas en el Proyecto

| Referencia 1: Escenario de Mesa en 1.ª Persona | Referencia 2: Cinemática Estilo *The Witcher* | Referencia 3: Pantallas de Estado (Victoria / Derrota) |
| :---: | :---: | :---: |
| ![Mesa en Primera Persona](assets/screen_mesa_base.png) | ![Cinemática Historia](assets/story_1.png) | ![Pantalla Victoria](assets/screen_victoria_only.png) |
| *Perspectiva de arco de madera, bandeja de piedra a la izquierda, grimorio `REGLAS` a la derecha y Don Putrefacto al centro.* | *5 lienzos narrativos a pantalla completa (`story_1.png` a `story_5.png`) con iluminación dramática.* | *Pantallas independientes generadas en la misma línea gráfica para Victoria (`screen_victoria_only.png`) y Derrota (`screen_derrota_only.png`).* |

---

### 6.2. Dirección de Audio (Síntesis Procedural Web Audio API)

Todo el apartado sonoro es generado en tiempo real por la clase `SoundEngine` en [game.js](game.js) utilizando **síntesis matemática pura (`W3C Web Audio API`)**, lo que elimina tiempos de descarga de archivos `.mp3`/`.wav` externos y evita bloqueos por derechos de autor:

| Identificador en Código | Tipo | Diseño Acústico / Síntesis | Evento que lo Dispara |
| :--- | :---: | :--- | :--- |
| `playWitcherChord(step)` | **BGM / Amb.** | Acorde sombrío de 3 osciladores (`sawtooth` + 2 `triangle`) con filtro paso bajo a `420 Hz` sobre progresión menor (`110 Hz`, `123.47 Hz`, `130.81 Hz`). | Transición entre cada uno de los 5 capítulos de la cinemática de historia. |
| `playStoneClack(pitch)` | **SFX UI** | Oscilador `triangle` con caída exponencial rápida (`165 Hz → 55 Hz` en `80 ms`). | Pasar el cursor (*hover*) o hacer clic sobre botones de piedra, madera o el grimorio `REGLAS`. |
| `playChip()` | **SFX Mesa** | Oscilador `sine` de alta frecuencia (`1850 Hz → 720 Hz` en `65 ms`) que emula el choque cerámico de una ficha de casino. | Hacer clic en las fichas de `$5`, `$25`, `$50`, `$100` o `$500` de la bandeja de piedra. |
| `playCardDeal()` | **SFX Mesa** | Buffer de ruido blanco con decaimiento exponencial filtrado por un `bandpass` (`1200 Hz → 420 Hz`, `Q = 3.0`) de `110 ms`. | Cada vez que la mano esquelética de Don Putrefacto extrae y lanza una carta sobre el tapiz. |
| `playDealerVoice()` | **Voz NPC** | Ráfaga de pulsos cortos (`55 ms`) modulados entre `95 Hz` y `160 Hz` con onda `sawtooth` filtrada, imitando el castañeteo gutural de una mandíbula ósea. | Sincronizado con cada sílaba del globo de texto de Don Putrefacto y la animación de `dealer_rig_jaw`. |
| `playWin()` / `playLose()` | **SFX Estado** | • **Victoria:** Arpegio ascendente mayor (`C5 → E5 → G5 → C6`) con onda `triangle`.<br>• **Derrota:** Descenso cromático grave (`196 Hz → 98 Hz`) con onda `sawtooth`. | Resolución de cada mano ganada/perdida y pantallas de Victoria o Derrota de nivel. |

---

### 6.3. Interfaz de Usuario (UI / HUD) y Flujo de Navegación (UX)

#### 🧭 Diagrama de Flujo Completo de Pantallas y Escenas en Phaser

```mermaid
stateDiagram-v2
    [*] --> BootLoadingScene: Carga de texturas + AssetFactory
    BootLoadingScene --> MainMenuScene: Pantalla Inicio (AVENTURA / PERSONALIZAR / AJUSTES / SALIR)

    MainMenuScene --> BlockCinematicScene: Clic en AVENTURA (1.ª vez) o CINE
    MainMenuScene --> CasinoMapScene: Clic en AVENTURA
    MainMenuScene --> WorkInProgressScene: Clic en PERSONALIZAR
    MainMenuScene --> OptionsOverlayScene: Clic en AJUSTES

    WorkInProgressScene --> MainMenuScene: Clic en VOLVER (¡Zona en Desarrollo!)
    BlockCinematicScene --> CasinoMapScene: Fin de los 5 Capítulos o SALTAR

    CasinoMapScene --> BlackjackScene: Seleccionar Casino Desbloqueado (1..5) + JUGAR
    CasinoMapScene --> MainMenuScene: Clic en VOLVER

    state BlackjackScene {
        [*] --> FaseApuesta
        FaseApuesta --> FaseTurnoJugador: REPARTIR
        FaseTurnoJugador --> FaseTurnoCrupier: PLANTARSE / DOBLAR / 21
        FaseTurnoCrupier --> FaseResolucion: Crupier >= 17 o Bust
        FaseResolucion --> FaseApuesta: Siguiente Mano
    }

    BlackjackScene --> PauseOverlayScene: Botón PAUSA o tecla ESC
    PauseOverlayScene --> BlackjackScene: CONTINUAR
    PauseOverlayScene --> OptionsOverlayScene: OPCIONES
    PauseOverlayScene --> CasinoMapScene: SALIR

    BlackjackScene --> VictoryOverlayScene: Banca Crupier == $0 (Victoria) & Jugador == $0 (Derrota)
    VictoryOverlayScene --> CasinoMapScene: CONTINUAR (Desbloquea siguiente Casino)
    VictoryOverlayScene --> BlackjackScene: REINTENTAR
```

#### 🖥️ Elementos del HUD en Partida (`BlackjackScene`)
1. **Barra Superior de Estado:**
   - Botón `⬅ MAPA`, indicador del nivel actual (`CASINO 1..5: NOMBRE`), **Medidor de Banca del Crupier** con barra de progreso hacia `$0`, **Saldo del Jugador (`$1,000`)**, botón `+ FICHAS` y botón de `PAUSA` / `SONIDO`.
2. **Elementos Diegéticos sobre la Mesa (Integradas en el mundo del juego):**
   - **Bandeja de Piedra (Esquina inferior izquierda):** 5 pilas interactivas de fichas (`$5`, `$25`, `$50`, `$100`, `$500`) + **5 pantallas digitales LED verdes** que muestran la cantidad exacta de fichas apostadas por denominación.
   - **Círculo Central de Apuesta:** Muestra las fichas apiladas físicamente y el monto total `APUESTA: $X`.
   - **Grimorio `REGLAS` (Esquina inferior derecha):** Libro físico interactivo que despliega el manual de reglas sin abandonar la mesa.
   - **Globo de Diálogo de Don Putrefacto:** Bocadillo estilo cómic junto al cráneo del Crupier que muestra sus comentarios en tiempo real.

---

## 7. Alcance Técnico y Plan de Producción (MVP / MoSCoW)

### 7.1. Stack Tecnológico y Herramientas de Producción

| Categoría | Herramienta / Tecnología Elegida | Justificación Técnica en el Proyecto |
| :--- | :--- | :--- |
| **Motor de Videojuego** | **Phaser 3.87.0 (`Phaser.AUTO` / WebGL2)** | Gestión de escenas múltiples, sistema de *tweens* de alta precisión, *blend modes* (`ADD` para iluminación de bordes) y escalado responsivo `Phaser.Scale.FIT` en `1376 × 768`. |
| **Gráficos Procedurales** | **HTML5 Canvas 2D API (`AssetFactory`)** | Generación en tiempo de carga de las 52 cartas, los 5 tapices de mesa distintos (`table_foreground_1..5`), la bandeja de piedra de 5 ranuras y el *rig* anatómico de 6 piezas del Crupier. |
| **Motor de Audio** | **W3C Web Audio API (`SoundEngine`)** | Síntesis de efectos de sonido, acordes estilo *The Witcher* y voz del Crupier con peso `0 KB` en archivos externos. |
| **Persistencia de Datos** | **Web Storage API (`localStorage`)** | Guardado automático de progreso de casinos desbloqueados (`unlockedCasinoMax`), configuración de sonido y estado de la cinemática (`rip_deal_save_v3`). |
| **Control de Versiones y CI/CD** | **Git + GitHub Actions + Butler CLI** | Dos tuberías automatizadas: [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) (despliegue a **GitHub Pages**) y [`.github/workflows/deploy-itchio.yml`](.github/workflows/deploy-itchio.yml) (empaquetado y publicación automática en **Itch.io**). |

---

### 7.2. Matriz MoSCoW de Alcance del Proyecto

| Prioridad | Funcionalidad / Módulo | Estado Actual en el Repositorio |
| :--- | :--- | :---: |
| **🟩 MUST HAVE**<br>*(Indispensable en el MVP jugable)* | • Motor completo de **Blackjack 21** (baraja de 52 cartas, cálculo flexible del As `1/11`, `Pedir`, `Plantarse`, `Doblar`, `Limpiar` y pago `3 a 2`).<br>• Escenario de mesa en primera persona con **Don Putrefacto articulado** (cráneo, mandíbula móvil, manos que reparten) y diálogos contextuales.<br>• **Bandeja de piedra con las 5 denominaciones de fichas (`$5`, `$25`, `$50`, `$100`, `$500`)** y sus 5 contadores LED.<br>• **Progresión por Mapa de 5 Casinos**, desbloqueables únicamente al dejar la banca del Crupier en `$0`, cada uno con su **propio diseño de tapiz de mesa**. | ✅ **100% Completado** |
| **🟦 SHOULD HAVE**<br>*(Mejoras clave implementadas)* | • **Cinemática de historia estilo *The Witcher*** de 5 capítulos con ilustraciones originales a pantalla completa (`story_1.png` a `story_5.png`).<br>• Pantallas independientes de **Victoria** (`screen_victoria_only.png`), **Derrota** (`screen_derrota_only.png`), **Pausa** y **Opciones** (control deslizante de volumen con calavera y pantalla completa).<br>• **Iluminación exacta sobre el borde poligonal** de cada botón sin desplazamientos.<br>• **Escaparate Web estilo *World of Warcraft*** en la raíz del proyecto + **Pipeline CI/CD hacia GitHub Pages e Itch.io**. | ✅ **100% Completado** |
| **🟨 COULD HAVE**<br>*(Deseable / Parcialmente incluido)* | • **Grimorio interactivo `REGLAS`** sobre la mesa y **Tienda Post-Mortem satírica** de recarga de fichas de emergencia.<br>• Pantalla de **Taller de Personalización (`¡Zona en Desarrollo! Estamos trabajando...`)** integrada como vista previa de futura expansión. | ✅ **Completado** |
| **🟥 WON'T HAVE**<br>*(Fuera de alcance por tiempo del semestre)* | • Multijugador en red en tiempo real (WebSockets) con varios jugadores sentados en la misma mesa.<br>• Sistema completo de compra de atuendos cosméticos para el avatar del jugador (dejado intencionalmente como pantalla *Work in Progress*).<br>• Otros minijuegos del salón antiguo (*Suerte & Fruta* y *Paranoia Walk*), los cuales quedan ocultos/clausurados por canon narrativo para enfocar el 100% de la producción en **RIP & Deal Blackjack 21**. | ⛔ **Descartado por Alcance** |

---

> **Firma de Aprobación de Diseño:**  
> *Leonardo Maldonado — Desarrollador y Diseñador Principal (`Scorguss Undead Studio`)*  
> *Escuela Politécnica Nacional (EPN) — Juegos Interactivos (ISWD823 - GR3)*
