# Pixel art en Umbral: investigación y mejoras aplicadas

Fecha: 9 dic 2026. Regla de partida: el pixel art no se cambia, se mejora. El nivel mínimo es el de la oficina (`~/dunder-mifflin`).

## 1. Lo que hace bien la oficina (y copiamos la técnica, no el arte)

| Técnica en la oficina | Dónde | Cómo se aplicó en Umbral |
|---|---|---|
| Mapa de luz: capa oscura con «sellos» radiales recortados (`destination-out`) y brillos aditivos (`lighter`) | `static/js/world.js` (`drawLighting`, `stamp()`) | Se añadió `luces()` con dos lienzos, `.luz` (oscuridad recortada) y `.brillo` (modo *screen*), a 1/4 de resolución para que la luz también sea pixelada. Hay luz cálida del jugador, violeta de la Sombra (crece con su valor), de los ojos de cada enemigo (`OJOS`), de la luna y la ventana y las velas por zona (`FIJAS`), y un parpadeo de los enemigos que arden. La oscuridad sube por zona: `.34 / .46 / .55`. |
| Rampas con `shade(hex, amt)` | `static/js/sprites.js` | Las rampas de 4 tonos ya existían; se cambiaron a rampas con desplazamiento de tono (*hue shift*) tomadas de Resurrect 64. |
| Escala nítida, sin suavizado | CSS `image-rendering: pixelated` | Ya estaba; ahora también cubre los lienzos de luz. |

## 2. Mejoras aplicadas en `index.html`

1. **Paleta Resurrect 64.** Las sombras van hacia el morado o el azul y las luces hacia el amarillo, en vez de oscurecer y aclarar el mismo color. Afecta a todos los sprites, iconos y arte de carta, porque salen del mismo `RAMP`.
2. **Contorno selectivo (*sel-out*).** El borde ya no es negro puro: es el tono más oscuro de cada rampa, oscurecido hacia el fondo (`selout()`). Las figuras se recortan sin parecer pegatinas.
3. **Iluminación de 2 capas** al estilo de la oficina (ver arriba).
4. **Partículas en rejilla de píxel.** Las chispas y los rayos se ajustan a una rejilla de 5 px (3 px en móvil), para que no haya *mixels* (píxeles de tamaños mezclados).
5. **Scanlines suaves** (10 % de opacidad, cada 4 px) sobre el escenario: un toque de CRT sin borrosidad.

Copias de seguridad: `index.v1.html` (original) e `index.v2.html` (antes del cambio de paleta), en el scratchpad de la sesión. Las capturas nuevas están en `docs/capturas/` (8 pantallas, a 1440×900 y a 390×844). QA sin excepciones.

## 3. Herramientas y librerías (GitHub, estrellas a dic 2026)

| Proyecto | ★ | Licencia | Para qué |
|---|---|---|---|
| [Orama-Interactive/Pixelorama](https://github.com/Orama-Interactive/Pixelorama) | 11 352 | MIT | Editor gratuito; **recomendado para Criz** |
| [aseprite/aseprite](https://github.com/aseprite/aseprite) | 41 464 | Código visible, de pago (~20 USD) | El estándar del sector |
| [LibreSprite/LibreSprite](https://github.com/LibreSprite/LibreSprite) | 8 951 | GPL-2.0 | Fork libre de un Aseprite antiguo |
| [piskelapp/piskel](https://github.com/piskelapp/piskel) | 13 055 | Apache-2.0 | Editor en el navegador |
| [KilledByAPixel/LittleJS](https://github.com/KilledByAPixel/LittleJS) | 4 445 | MIT | Motor JS ligero con partículas pixeladas |
| [KilledByAPixel/ZzSprite](https://github.com/KilledByAPixel/ZzSprite) | 172 | MIT | Generador de sprites procedurales diminuto |
| [zfedoran/pixel-sprite-generator](https://github.com/zfedoran/pixel-sprite-generator) | 630 | MIT | Monstruos y naves simétricos por máscara (idea útil para enemigos) |
| [jwagner/normalmap.js](https://github.com/jwagner/normalmap.js) | 201 | MIT | Iluminación con mapas de normales en 2D |
| [pixijs/filters](https://github.com/pixijs/filters) | 1 168 | MIT | CRT, bloom, glow (necesita PixiJS, así que no se usa) |
| [ozwaldorf/lutgen-rs](https://github.com/ozwaldorf/lutgen-rs) | 615 | MIT | Ajustar cualquier imagen a una paleta |
| [libretro/glsl-shaders](https://github.com/libretro/glsl-shaders) | 1 295 | Varía por shader | Referencia de shaders CRT |
| [LiberatedPixelCup/…Character-Generator](https://github.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator) | 2 278 | GPL-3.0 (arte CC-BY-SA/GPL) | **No usar**: obliga a atribuir y compartir igual |

Por qué no se añadió ninguna librería: el juego es un solo archivo sin dependencias, y todo lo de arriba se reproduce en pocas líneas de canvas.

## 4. Leira PixelFX (leira.studio)

- Es una app de escritorio gratuita en beta (macOS arm64, Windows, Linux), con **866 efectos de partículas pixel** y editor de escenas. Exporta hojas de sprites con fondo transparente.
- Licencias mezcladas:
  - 532 efectos propios de Leira: según sus términos, uso **no comercial** por defecto.
  - 244 efectos de pixelfx.io: MIT.
  - 90 efectos de OpenGameArt: CC0.
- Veredicto: sirve para prototipar efectos (golpes, magia), pero **no se ha descargado ni incluido nada**. Para usarla habría que exportar solo efectos MIT o CC0 y anotarlos en `creditos.md`. Requiere el permiso de Criz para descargar.
- Enlaces: https://leira.studio/projects/leira-pixelfx · https://leira.studio/regulamin

## 5. Paletas de Lospec para «horror cósmico + esperanza»

| Paleta | Autor | Colores | Comentario |
|---|---|---|---|
| [Resurrect 64](https://lospec.com/palette-list/resurrect-64) | Kerrie Lake | 64 | **Adoptada.** Morados fríos para el horror y ocres cálidos para la esperanza |
| [Midnight Ablaze](https://lospec.com/palette-list/midnight-ablaze) | Inkpendude | 7 | Rojos sobre negro; buena para el jefe |
| [Twilight 5](https://lospec.com/palette-list/twilight-5) | Star | 5 | Crepúsculo mínimo |
| [Gothic Bit](https://lospec.com/palette-list/gothic-bit) | HiroHi | 8 | Gótica |
| [Bloodmoon21](https://lospec.com/palette-list/bloodmoon21) | Ademack | 21 | Horror |
| [Darkseed 16](https://lospec.com/palette-list/darkseed-16) | Ricardo Juchem | 16 | Biomecánica |
| [SLSO8](https://lospec.com/palette-list/slso8) | Luis Miguel Maldonado | 8 | Atardecer melancólico |
| [Endesga 32](https://lospec.com/palette-list/endesga-32) | Endesga | 32 | Todoterreno |

Para seguir buscando, en Lospec están las etiquetas `/tag/horror`, `/tag/cosmic` y `/tag/gothic`.

## 6. Packs CC0 recomendados (NO descargados)

| Pack | Licencia | Nota |
|---|---|---|
| [Kenney 1-Bit Pack](https://kenney.nl/assets/1-bit-pack) | CC0 | 1078 tiles de 16×16, ideal para iconos |
| [Kenney Micro Roguelike](https://kenney.nl/assets/micro-roguelike) | CC0 | 8×8 |
| OpenGameArt «Free pixel effects pack» | CC0 | Explosiones y magia |
| OpenGameArt «Fantasy action icons and card design» | CC0 | Marcos de carta |
| itch.io «Pixelike» (FartFish) | CC0 | |
| itch.io «Roguelike random icons + cards» (SevenWave7) | CC0 | |

**Evitar** por su licencia: Azuna 1-Bit Fantasy Items (de pago), las cartas de greenpixels (CC-BY 4.0, exigen atribución) y los sprites LPC (CC-BY-SA/GPL).

## 7. Técnica (lecturas)

- Contornos con color: https://lospec.com/articles/pixel-art-outlines-part-2-using-color
- Contorno selectivo: https://itch.io/t/2422252/pixel-tutorial-selective-outlines
- Sombreado y *hue shift*: https://pixnote.net/en/learn/shading
- Luz con normal maps: https://29a.ch/2010/3/24/normal-mapping-with-javascript-and-canvas-tag

## 8. Siguientes pasos posibles

- Normal maps procedurales para que la luz «envuelva» a los sprites (técnica de normalmap.js, sin la librería).
- Generador de enemigos por máscara simétrica (idea de pixel-sprite-generator) para tener variantes de élite.
- Que Criz retoque sprites en Pixelorama: exportar el canvas de `hornear()` a PNG y reimportarlo.
