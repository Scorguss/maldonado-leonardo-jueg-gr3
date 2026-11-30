# RIP & Deal — Blackjack 21: Edición Apocalipsis Zombi (ISWD823 - GR3)

**Autor:** Leonardo Maldonado  
**Institución:** Escuela Politécnica Nacional (EPN)  
**Materia:** Juegos Interactivos (ISWD823 - GR3)  
**Tecnologías:** HTML5, CSS3 Moderno, JavaScript, Phaser 3 (`1376 × 768` Widescreen), Web Audio API  

---

## 🌐 Enlace a GitHub Pages (Juego en Vivo y Portal Web Oficial)

Puedes jugar directamente en línea o explorar el portal promocional estilo *World of Warcraft* a través de GitHub Pages:

- 🎮 **Juego en Vivo (Blackjack 21):** [https://scorguss.github.io/maldonado-leonardo-jueg-gr3/](https://scorguss.github.io/maldonado-leonardo-jueg-gr3/)
- 🏰 **Portal Web Oficial (Estilo World of Warcraft):** [https://scorguss.github.io/maldonado-leonardo-jueg-gr3/web/](https://scorguss.github.io/maldonado-leonardo-jueg-gr3/web/)
- 📊 **Presentación de Conceptos de Diseño:** [https://scorguss.github.io/maldonado-leonardo-jueg-gr3/presentacion.html](https://scorguss.github.io/maldonado-leonardo-jueg-gr3/presentacion.html)

---

## 🧟‍♂️♠ Descripción General del Juego

**RIP & Deal** es un juego de **Blackjack 21** ambientado en un mundo posapocalíptico zombi e ilustrado con estética de cómic oscuro. Tras convertir a toda la humanidad en muertos vivientes, los zombies descubrieron que sin cerebros que perseguir el aburrimiento era insoportable; como no les gusta pensar demasiado, coronaron al **Blackjack 21** como el rey indiscutible de los juegos de apuestas del inframundo.

### ✨ Características Principales

1. **Interfaz Artística Completa e Iluminación Exacta de Contornos**:
   - Pantallas de **Inicio**, **Carga**, **Mapa de Casinos**, **Opciones**, **Pausa**, **Victoria**, **Derrota** y **Personalización (En Desarrollo)**.
   - Iluminación de botones trazada exactamente sobre el polígono del borde de cada botón sin desplazamientos ni deformaciones de la interfaz.

2. **Cinemática Estilo *The Witcher* (5 Capítulos Ilustrados)**:
   - Narración capítulo por capítulo a pantalla completa con ilustraciones originales en el estilo artístico del juego (`story_1.png` a `story_5.png`), explicando el origen de las apuestas zombi y el reinado de **Don Putrefacto**.

3. **Progresión por Mapa de 5 Casinos y 5 Tapices de Mesa Únicos**:
   - Para superar un nivel y desbloquear el siguiente casino en el mapa, debes **dejar al Crupier sin un solo centavo (`$0`)**:
     - **Casino 1 — *El Ataúd Dorado*** (Banca del Crupier: `$250`) · Tapiz **Verde Esmeralda de Cripta** con entramado de ondas del río tóxico.
     - **Casino 2 — *La Ruleta Podrida*** (Banca del Crupier: `$400`) · Tapiz **Verde Musgo de Taberna** con tramado de rombos de cantina.
     - **Casino 3 — *Feria del Hoyo Negro*** (Banca del Crupier: `$600`) · Tapiz **Púrpura Real de Carpa** con franjas radiales de circo.
     - **Casino 4 — *Búnker del Colmillo*** (Banca del Crupier: `$900`) · Tapiz **Carbón y Brasas de Convoy** con marcas de neumáticos y anillos de fuego.
     - **Casino 5 — *Trono del Rey Lich*** (Banca del Crupier: `$1,500`) · Tapiz **Carmesí Imperial y Oro** con filigrana gótica de rosetón de catedral.

4. **Escenario de Mesa en Primera Persona Dibujado y Animado por Código**:
   - **Don Putrefacto Articulado**: Cráneo anatómico detallado, mandíbula móvil sincronizada con sus frases ingeniosas (`DEALER_QUOTES`) y voz sintetizada (`Web Audio API`), costillas, abrigo con cuello de piel en doble capa, sombrero con pluma roja y manos esqueléticas articuladas que reparten desde el mazo.
   - **Bandeja de Piedra con 5 Denominaciones de Fichas (`$5` a `$500`)**: Carriles tallados en piedra para fichas de **`$5`**, **`$25`**, **`$50`**, **`$100`** y **`$500`** con **5 contadores digitales LED** en tiempo real.
   - **Grimorio `"REGLAS"` y Sabot de Cartas**: Libro interactivo sobre la mesa para consultar las reglas oficiales del Blackjack 21 en cualquier momento.

---

## 🎮 Controles

- **Ratón**:
  - Clic en las fichas de la bandeja de piedra (`$5`, `$25`, `$50`, `$100`, `$500`) para apostar.
  - Clic en el mazo central o en **`REPARTIR`** para iniciar la mano.
  - Clic en **`PEDIR`**, **`PLANTARSE`**, **`DOBLAR`** o **`LIMPIAR`**.
  - Clic en el grimorio **`REGLAS`** sobre la mesa para abrir/cerrar el manual de reglas.
- **Teclado**:
  - <kbd>ESPACIO</kbd> o <kbd>H</kbd>: Pedir Carta (*Hit*)
  - <kbd>S</kbd>: Plantarse (*Stand*)
  - <kbd>D</kbd>: Doblar Apuesta (*Double Down*)
  - <kbd>ENTER</kbd>: Repartir / Nueva Mano
  - <kbd>C</kbd>: Limpiar Apuesta
  - <kbd>ESC</kbd> o <kbd>P</kbd>: Menú de Pausa

---

## 🚀 Cómo Ejecutar el Proyecto Localmente

Puedes abrir directamente el archivo [index.html](index.html) o levantarlo con un servidor local:

```bash
# Servidor local con Python (en la raíz del proyecto)
python -m http.server 8090

# Acceso en el navegador
http://localhost:8090
```
