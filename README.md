# RIP & Deal — Blackjack 21: Edición Apocalipsis Zombi (ISWD823 - GR3)
### Taller: *«El Alma, el Escaparate y la Fábrica Automática»*

**Autor:** Leonardo Maldonado  
**Estudio Indie:** Scorguss Undead Studio (EPN - GR3)  
**Institución:** Escuela Politécnica Nacional (EPN)  
**Materia:** Juegos Interactivos (ISWD823 - GR3)  
**Tecnologías:** HTML5, CSS3 Moderno, JavaScript, Phaser 3 (`1376 × 768` Widescreen), Web Audio API, GitHub Actions CI/CD + Butler CLI  

---

## 🌐 Enlaces Oficiales para Compartir en Teams

1. 🏰 **Escaparate Digital / Landing Page (Estilo *World of Warcraft* en la raíz de GitHub Pages):**  
   👉 **[https://scorguss.github.io/maldonado-leonardo-jueg-gr3/](https://scorguss.github.io/maldonado-leonardo-jueg-gr3/)**
2. 🎮 **Canvas Directo del Juego en Phaser (Subcarpeta `juego/`):**  
   👉 **[https://scorguss.github.io/maldonado-leonardo-jueg-gr3/juego/](https://scorguss.github.io/maldonado-leonardo-jueg-gr3/juego/)**
3. 🚀 **Hogar Indie Elegido (Página del Estudio en Itch.io):**  
   👉 **[https://scorguss.itch.io/rip-and-deal-blackjack-21](https://scorguss.itch.io/rip-and-deal-blackjack-21)**
4. 🤖 **Archivo YAML de Automatización CI/CD (GitHub Actions + Butler):**  
   👉 **[.github/workflows/deploy-itchio.yml](.github/workflows/deploy-itchio.yml)** y **[.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)**
5. 📘 **Examen — Game Design Document Oficial (GDD en Markdown y Presentación PDF):**  
   👉 **[GDD_RIP_and_Deal.pdf](GDD_RIP_and_Deal.pdf)** *(Presentación PDF de 10 diapositivas con la línea artística de RIP & Deal)* · **[GDD.md](GDD.md)** *(Versión Markdown completa)*.

---

## 🌟 Misión 1: El Alma del Juego (Narrativa y Propósito)

### 🪝 El «Hook» (Logline Creativo)
> *«En un apocalipsis donde toda la humanidad se convirtió en zombi y perdió el gusto por pensar, el último apostador con una neurona funcional debe usar la probabilidad, el cálculo mental rápido y la gestión de riesgo para sumar 21 y dejar en bancarrota ($0) a los 5 Casinos del Inframundo dirigidos por el esqueleto mafioso Don Putrefacto.»*

### 🧠 La Resonancia Ludonarrativa (¿Por qué la mecánica justifica el aprendizaje?)
En el universo del juego, los muertos vivientes sufren de pereza cognitiva extrema: clausuraron la máquina tragamonedas de frutas porque sus 24 luces LED les provocaban migraña necrótica y descartaron el ajedrez porque derretía sus cerebros secos. Sin embargo, para vencer a **Don Putrefacto** y reducir su banca a `$0` en cada uno de los 5 Casinos, el jugador descubre que el azar puro no basta y debe dominar tres pilares educativos:

1. **Aritmética Mental Bajo Presión y Bifurcación Lógica (El As = 1 u 11):** Cada carta repartida exige recalcular instantáneamente manos blandas (*soft hands*) y duras (*hard hands*) sin exceder el límite de 21.
2. **Probabilidad Condicional y Estadística Aplicada:** Como el Crupier sigue una regla determinista (*pide carta con 16 o menos y se planta en 17*), el jugador interioriza empíricamente el cálculo de riesgo de quiebra (*bust*) frente a la carta visible de la banca.
3. **Gestión de Capital (*Bankroll Management*) y Crítica a la Falacia del Apostador:** Con 5 denominaciones de fichas (**\$5, \$25, \$50, \$100 y \$500**) y una tienda satírica de emergencia, el juego enseña control de riesgo financiero y parodia los peligros de las microtransacciones y las apuestas impulsivas.

---

## ⚖️ Misión 2: Las Reglas del Mundo Real (Legal y Ético)

### 🛡️ Clasificación Creativa (ESRB / PEGI Post-Mortem)
- **Clasificación `Z-21` (*Zombies & Mortales*):** *«Apto para cualquier humano con pulso y muertos vivientes con al menos 1 neurona activa. Contiene humor negro esquelético, sarcasmo de ultratumba, sumas rápidas hasta 21 y apuestas 100% ficticias sin dinero real.»*
- **Compromiso Ético Anti-Ludopatía:** Ninguna ficha tiene valor monetario real. La pasarela de recarga en bancarrota es una parodia educativa explícita con autocompletado de tarjeta falsa (*Don Putrefacto VIP*) que concientiza sobre los patrones oscuros (*dark patterns*) de monetización en videojuegos.

### 🏛️ El «Muro de Honor» (Créditos y Licencias)
| Recurso / Componente | Autoría y Origen | Licencia |
| :--- | :--- | :--- |
| 🎨 **Dirección de Arte, UI y Escenario Procedural** | **Leonardo Maldonado (EPN - GR3)** · Conceptos originales (*INICIO LOGIN JUEGO.pdf*) y renderizado procedural en Canvas 2D (`AssetFactory`). | `CC BY-NC-SA 4.0` |
| 🔊 **Efectos de Sonido y Voz Sintetizada** | **Motor Propio `SoundEngine`** · Síntesis matemática en tiempo real con osciladores y filtros mediante estándar *W3C Web Audio API* (0 archivos de audio externos). | `CC0 1.0` (Dominio Público) |
| ⚙️ **Motor de Videojuego HTML5 / WebGL** | **Phaser 3.87.0** (*Photonstorm / Richard Davey*). | `MIT License` |
| 🔤 **Tipografías Góticas y Arcade** | **Google Fonts** (*Cinzel Decorative*, *Cinzel*, *Luckiest Guy*, *Outfit*, *Share Tech Mono*). | `SIL Open Font License 1.1` |

---

## 🎨 Misión 3: El Escaparate Digital (Landing Page en GitHub Pages)

- El archivo raíz [index.html](index.html) funciona como el **Escaparate Digital Inmersivo** con dirección visual inspirada en el portal oficial de **World of Warcraft** (barras estilo *Battle.net / Undead.net*, partículas de brasas en Canvas, marcos ornamentales dorados, visor interactivo de los 5 capítulos de historia, hotspots sobre la mesa en 1.ª persona y simulador de los 5 tapices de casino).
- Incluye el botón gigante **`¡JUGAR AHORA EN PANTALLA COMPLETA!`** que redirige a la subcarpeta dedicada del canvas de Phaser: [`juego/index.html`](juego/index.html).

---

## 🚀 Misión 4 y 🤖 Misión Legendaria: Hogar Indie (Itch.io) + CI/CD con Butler

Elegimos **Itch.io** como el hogar indie del juego y configuramos una tubería completa de **Integración y Despliegue Continuo (CI/CD)** en [`.github/workflows/deploy-itchio.yml`](.github/workflows/deploy-itchio.yml) usando `josephbmanley/butler-publish-itchio-action` y **Butler CLI**:

```yaml
name: "🤖 Fábrica Automática CI/CD — Deploy to Itch.io (Butler)"

on:
  push:
    branches: ["main"]
  workflow_dispatch:

jobs:
  publish-itchio:
    name: "🚀 Empaquetar y Publicar Build HTML5 en Itch.io con Butler"
    runs-on: ubuntu-latest
    steps:
      - name: "1. Checkout del repositorio RIP & Deal"
        uses: actions/checkout@v4

      - name: "2. Preparar paquete HTML5 autocontenido para Itch.io (dist-itchio)"
        run: |
          mkdir -p dist-itchio/assets
          cp juego/index.html dist-itchio/index.html
          cp game.js dist-itchio/game.js
          cp -r assets/* dist-itchio/assets/
          sed -i "s|../assets/|assets/|g" dist-itchio/index.html
          sed -i "s|../game.js|game.js|g" dist-itchio/index.html

      - name: "3. Desplegar automáticamente a Itch.io vía Butler CLI"
        if: ${{ env.BUTLER_CREDENTIALS != '' }}
        uses: josephbmanley/butler-publish-itchio-action@master
        env:
          BUTLER_CREDENTIALS: ${{ secrets.BUTLER_API_KEY }}
          CHANNEL: html5-main
          ITCH_GAME: ${{ vars.ITCH_GAME || 'rip-and-deal-blackjack-21' }}
          ITCH_USER: ${{ vars.ITCH_USER || 'scorguss' }}
          PACKAGE: dist-itchio
```

### ⚙️ Cómo activar tu API Key de Butler en 3 pasos:
1. En tu cuenta de **Itch.io**, crea el proyecto `rip-and-deal-blackjack-21` (Kind of project: **HTML**) y genera tu clave en **Settings → API keys**.
2. En tu repositorio de GitHub (`Scorguss/maldonado-leonardo-jueg-gr3`), ve a **Settings → Secrets and variables → Actions** y crea el secret `BUTLER_API_KEY` con tu clave.
3. ¡Listo! Cada `git push origin main` publicará el juego simultáneamente en **GitHub Pages** y en **Itch.io** en menos de 2 minutos.
