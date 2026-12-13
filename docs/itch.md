# Subir Umbral a itch.io

Esta guía cubre lo que hace falta para publicar el juego en itch.io. El proyecto ya existe como **borrador privado (Draft)** en `csilvestre.itch.io/umbral` y se actualiza con cada versión. **No se ha publicado.** El botón de publicar te toca a ti.

## 1. Lo que ya está preparado (carpeta `dist/`)

| Archivo | Para qué sirve |
|---|---|
| `dist/umbral-itch.zip` | El juego, con `index.html` en la raíz. Lleva `index.html`, `js/`, `css/` e `img/` (sprites, ilustraciones de cartas e imágenes del Archivo). Deja fuera `fuentes/`, `docs/`, `tools/`, `serve.py` y los bots. |
| `dist/portada-630x500.png` | La portada (*cover image*), al tamaño que recomienda itch: 630×500. |
| `dist/capturas-itch/` | 9 capturas de la v6 para la página: 8 de escritorio a 1440×900 y una de móvil. Las de la v5 están en `dist/capturas-itch/v5/`. |

El ZIP ya se ha probado como lo sirve itch, descomprimido y dentro de un iframe de otro dominio de 1280×720:
- Carga sin errores.
- Arranca la historia.
- La partida guardada sigue ahí después de recargar la página.

Además se ha comprobado que ninguna pantalla se corta a 1280×720, 960×600 ni 390×844 (móvil en vertical).

**Requisitos de itch para juegos HTML**, todos cumplidos:
- Un ZIP con `index.html` en la raíz y todos los archivos que necesita el juego.
- Los nombres distinguen mayúsculas de minúsculas. Aquí todo va en minúsculas y con rutas relativas.
- Límites orientativos, según informan usuarios: unos 1000 archivos por ZIP y 200 MB por archivo. Umbral está muy por debajo de ambos.

## 2. Pasos en itch.io

1. Entra en tu cuenta y ve a **Dashboard → Create new project**.
2. **Title**: `Umbral`. **Project URL**: por ejemplo `tu-usuario.itch.io/umbral`.
3. **Short description or tagline**: la del apartado 3.
4. **Classification**: *Games*. **Kind of project**: **HTML**.
5. **Release status**: *Released* (el juego tiene principio, final y final verdadero). Si prefieres recibir opiniones primero, elige *In development*.
6. **Pricing**: *No payments*, o *$0 or donate* si quieres permitir donaciones. Para cobrar hay que configurar pagos en tu cuenta.
7. **Uploads → Upload files**: sube `dist/umbral-itch.zip` y marca **«This file will be played in the browser»**.
8. **Embed options**:
   - **Viewport dimensions**: **1280 × 720**. También se ha probado 960 × 600, por si prefieres la columna estrecha de itch.
   - ✅ **Mobile friendly**, con **Orientation: Portrait**. En el móvil, Umbral se juega en vertical. Si alguien gira el móvil, el juego le pide que lo vuelva a poner en vertical.
   - ✅ **Fullscreen button**.
   - ✅ **Automatically start on page load**. El título no suena hasta el primer clic, así que no molesta.
   - ⬜ **Enable scrollbars**: no hace falta, porque los paneles largos ya tienen su propio scroll.
   - ⬜ **SharedArrayBuffer support**: no hace falta.
9. **Details**: copia la descripción del apartado 3.
10. **Genre**: *Card Game*. **Tags**: elige hasta 10 del apartado 4.
11. **AI generation disclosure** (obligatorio): ver el apartado 5.
12. **Languages**: *Spanish*. **Inputs**: *Mouse*, *Keyboard*, *Touchscreen*.
13. **Average session**: *About a half-hour*. Una noche completa dura entre 20 y 40 minutos.
14. **Cover image**: `dist/portada-630x500.png`.
15. **Screenshots**: las de `dist/capturas-itch/`. Recomiendo este orden: `arte`, `combate`, `jefe`, `tejedora`, `nombrar`, `mapa`, `faro`, `codice` y `combate-390`.
16. **Visibility**: guarda primero como **Draft** y prueba la página con **View page** (apartado 6). Cuando todo vaya bien, cambia a **Public**. Para enseñárselo antes a pocas personas, usa *Restricted*.
17. **Community**: *Comments*, si quieres recibir opiniones.

## 3. Textos para la página

### Español (principal)

**Tagline:** Roguelike de cartas con historia: devuelve su nombre a los monstruos y pelearán a tu lado.

**Descripción:**

> *«Cada monstruo fue alguien. Recuerda su nombre.»*
>
> Una noche aparece una marca en tu muñeca. Al dormir caes en el **Umbral**, un mar gris donde acaba todo lo que el mundo olvida. Para volver tienes que cruzarlo y hacer callar a la Campana.
>
> **Umbral** es un roguelike de cartas con historia. Cada noche es una partida y, ganes o pierdas, la historia avanza.
>
> - **Nombra a los monstruos.** Debilítalos y devuélveles su nombre: dejan de ser monstruos y se convierten en **Ecos** que pelean a tu lado. Hay 21 Ecos, con evoluciones y variantes brillantes muy raras.
> - **Sube de nivel a tu manera.** Cada nivel tu Don mejora solo y tú repartes 2 puntos entre Vigor, Fuerza, Guardia, Mente y Velocidad. Cada noche, una build distinta.
> - **Cuatro Dones** que se juegan de forma muy distinta:
>   - *Penumbra*: tu sombra pelea contigo.
>   - *Brasa*: quemaduras que no perdonan.
>   - *Bastión*: escudos y espinas.
>   - *Lazo*: tus Ecos al mando.
> - **Afinidades en ciclo**: Sal, Sombra, Brasa, Hierro y Marea. Cambia de Eco a mitad del combate para golpear donde más duele.
> - **Despierta tu Don** a mitad de la noche y desata Artes finales con *cut-ins* al estilo manga.
> - **Una historia completa**:
>   - Prólogo y cuatro capítulos.
>   - Un rival que también busca a alguien.
>   - Guardianes que fueron personas.
>   - Un Faro que es tu refugio entre noches.
>   - Un mural con un nombre perdido y un final verdadero.
> - **Cuatro modos**: la *Historia* del Capítulo I; *Travesía*, roguelike puro con semilla para compartir; *Noche sin fin*, sin final y cada vuelta más dura; y la *Pesadilla del día*, la misma noche para todo el mundo, con racha de días seguidos y un resultado para compartir.
> - **Rompe su guardia**: cada enemigo tiene una coraza. Quiébrala con golpes eficaces y perderá su turno.
> - **Una historia repartida por el mapa**: fragmentos en las ruinas, cartas que el mar devuelve en botellas y errantes cuyas historias siguen de una noche a otra.
> - **Mucho que descubrir**: 105 cartas, 28 reliquias, 21 eventos, votos al empezar, corrientes que cambian las reglas, Códice de criaturas, ventana de estado, títulos, 35 logros, encargos diarios, una bitácora de tus últimas noches y 5 niveles de Grieta.
> - **Pixel art grotesco y música compuesta en tiempo real.** Se juega en el navegador, con ratón, teclado o pantalla táctil (también en el móvil, en vertical), y la partida se guarda sola.
>
> **Controles:** ratón o táctil. Atajos: `1`–`9` para jugar cartas, `E` para terminar el turno, `N` para nombrar, `R` para el Relevo, `D` para ver el mazo, `Esc` para las opciones y `Espacio` para avanzar el diálogo.
>
> **Idioma:** español.
>
> *Creado con ayuda de IA (Claude, de Anthropic).*

### English (optional, second block)

**Tagline:** A story-driven card roguelike: give monsters back their names and they'll fight by your side.

> *"Every monster was someone. Remember their name."*
>
> One night a mark appears on your wrist. When you fall asleep you drop into the **Threshold**, a grey sea where everything the world forgets ends up. To get back, you must cross it and silence the Bell.
>
> - **Name the monsters**: weaken them and give them back their names. They become **Echoes** that fight with you: 21 to collect, with evolutions and rare shiny variants.
> - **Four Gifts** with very different playstyles: shadow ally, burns, shields and thorns, or commanding your Echoes.
> - **A full story** with a prologue, four chapters, a rival, named guardians and a true ending.
> - **Four modes**: Story, a pure roguelike run with shareable seeds, an endless night and a daily nightmare.
> - Grotesque pixel art and a soundtrack composed live in code. It plays in the browser with mouse, keyboard or touch, and it saves automatically.
>
> **Language: Spanish only** (the game text is in Spanish).
>
> *Made with AI assistance (Claude, by Anthropic).*

## 4. Etiquetas sugeridas (elige hasta 10)

`roguelike`, `deckbuilding`, `card-game`, `pixel-art`, `story-rich`, `creature-collector`, `turn-based`, `singleplayer`, `dark-fantasy`, `monsters`, `anime`, `spanish`

## 5. Declaración de IA (obligatoria en itch)

Desde noviembre de 2024, itch pide en la página de edición de cada proyecto el campo **Generative AI Disclosure**. Si respondes «sí», el proyecto recibe la etiqueta de IA generativa y eliges qué partes la usan. Las opciones son gráficos, sonido, texto y diálogo, y código. Según su política, hay que declararlo **aunque el resultado se haya retocado a mano**.

Lo honesto aquí es responder **sí** y marcar **las cuatro**:
- **Code**: el juego se programó con ayuda de Claude.
- **Text & Dialog**: la historia, los diálogos y las cartas se escribieron con su ayuda.
- **Graphics**: los sprites de personajes y criaturas, las ilustraciones de las cartas y las imágenes del Archivo se generaron con IA (Google Flow) y se convirtieron a pixel art con herramientas propias. La interfaz y los efectos se dibujan con código escrito con ayuda de Claude.
- **Sound**: la música y los efectos se componen y sintetizan con código escrito igual.

La decisión final es tuya, pero declararlo evita problemas con las normas de itch.

## 6. Comprobar después de subir (en la página en Draft)

- [ ] La página carga y se ve la portada del juego. Los botones responden.
- [ ] Tras el primer clic suenan los efectos y el ambiente. Desde Opciones se puede silenciar o bajar el volumen.
- [ ] Juega hasta el primer combate, cierra la pestaña y vuelve. Debe aparecer **Continuar**.
- [ ] El botón de pantalla completa de itch funciona y `Esc` la cierra.
- [ ] En el móvil, **Run game** abre el juego a pantalla completa en vertical. Si giras el móvil, sale el aviso «Gira el móvil».
- [ ] Las tildes y la «ñ» se ven bien, y la fuente pixelada carga.

## 7. Cosas que conviene saber

- **Partidas guardadas**: se guardan en el navegador de cada jugador. Si alguien borra los datos del sitio o cambia de navegador o de dispositivo, empieza de cero. No hay guardado en la nube.
- **Fuentes**: Silkscreen e IBM Plex Mono se cargan desde Google Fonts, lo que necesita internet. En itch siempre lo hay. Si un día quieres ofrecer también una **descarga para jugar sin conexión**, hay que meter las fuentes en el ZIP. Su licencia (SIL OFL) lo permite, pero hay que descargarlas, así que se haría solo con tu permiso. Sin ellas, el juego usa una fuente monoespaciada del sistema.
- **Tamaños muy bajos**: en una ventana de escritorio de menos de unos 560 px de alto, la mano de cartas no cabe entera. Con el tamaño recomendado (1280×720) o en pantalla completa no pasa.
- **Actualizar**: para subir una versión nueva, vuelve a crear el ZIP como se explica abajo y usa *Replace* en la subida existente. Si quieres contar los cambios, escribe un *devlog*.
- **Crear el ZIP de nuevo**, desde la carpeta del juego:

```bash
cd ~/umbral && rm -f dist/umbral-itch.zip && zip -r -X dist/umbral-itch.zip index.html js css img -x "*.DS_Store" -x "js/escultor.js"
```

## 8. Créditos para la página (genéricos)

> **Umbral**: historia, diseño y cartas hechos para este juego. Personajes y criaturas generados con IA (Google Flow) y convertidos a pixel art con herramientas propias; interfaz y efectos dibujados con código. Música y sonido compuestos y sintetizados en tiempo real con código.
> Tipografías: Silkscreen (Jason Kottke) e IBM Plex Mono (IBM), con licencia SIL Open Font License 1.1.
> Paleta inspirada en Resurrect 64 (Kerrie Lake).
> Creado con ayuda de IA (Claude, de Anthropic).

Fuentes de los requisitos:
- [Guía oficial de juegos HTML5 de itch.io](https://itch.io/docs/creators/html5)
- [Hilo sobre límites de archivos](https://itch.io/t/5327199/too-many-files-in-zip-to-load-game)
- [Declaración de IA (PC Gamer)](https://pcgamer.com/software/platforms/indie-distribution-platform-itch-io-now-requires-asset-creators-to-disclose-the-use-of-generative-ai-in-their-work)
- [Declaración de IA (Engadget)](https://www.engadget.com/ai/itchio-marketplace-now-requires-asset-creators-to-disclose-their-use-of-generative-ai-130031999.html)
- [Normas de calidad de itch](https://itch.io/docs/creators/quality-guidelines)
