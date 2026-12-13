# Novedades de Umbral

## v6: «Capítulo I · La Campana Ahogada» (12 dic 2026)

El juego entero pasa a ser el **Capítulo I**, con arte nuevo, cuatro modos y muchísimo más que descubrir entre partidas. El plan completo está en [`plan-v6.md`](plan-v6.md).

### Arte
- **Sprites nuevos**: se generan con IA (Google Flow, imágenes a 0 créditos) y se convierten a pixel art de verdad con `tools/pixelar.py`. Esa herramienta quita el fondo croma, detecta la rejilla, reduce la paleta y añade contorno. Después, `js/arte.js` les da respiración o vaivén, un halo en los píxeles que brillan y la variante brillante. Las fuentes están en `fuentes/` y los parámetros, en `tools/arte.json`.
- **El héroe cambia según el Don**, con estética manga oscura: Penumbra, Brasa, Bastión y Lazo, cada uno con su forma despierta. La máscara de Penumbra despierta es una careta de diablo de carnaval caribeño.
- **Ilustraciones de cartas**: dibujos monocromos que se pixelan con `tools/cartas.py` y se tiñen con el color de cada Don.
- **Imágenes del Archivo**: vitrales y dibujos de creyón, pixelados con `tools/archivo.py`.
- Si falta una imagen, el juego usa el sprite dibujado por código de antes, así que nunca se rompe nada.

### Modos (pantalla «Antes de dormir»)
- **Historia**: el Capítulo I.
- **Travesía**: roguelike puro. Cuatro zonas sin escenas, Guardianes que cambian y una **semilla** para repetir o compartir la noche.
- **Noche sin fin**: las zonas vuelven una y otra vez, cada vuelta más duras. Cada Guardián trae una **Corriente** nueva. Hay récord por Don.
- **Pesadilla del día**: la misma noche para todo el mundo, con el mismo Don, el mismo mapa y las mismas Corrientes. Cambia a medianoche.

### Historia
- **Vísperas**, el reino olvidado que fundió la Campana con los nombres de sus súbditos. Su rey perdió su propio nombre.
- **El giro de Ari**: de niño ya estuvo en el Umbral y le prometió a Alba que volvería.
- **Gancho del Capítulo II** tras los créditos: el trono de sal, la voz del Rey y la cadena de Dorian, que tira sola. Termina con el cartel «Capítulo II · El Rey sin Nombre».
- **Archivo del Faro**: 29 fragmentos repartidos en 5 colecciones que se encuentran en las **Ruinas** del mapa, en cualquier orden y en cualquier modo:
  - Dibujos de alguien pequeño (5).
  - Bitácora del Farero (6).
  - Vitrales de Vísperas (6).
  - Cartas de Dorian a Lía (4).
  - **Cartas en botellas** (8): solo fuera de la Historia, cuando el mar las devuelve.
- **Errantes** con historias que siguen de una partida a otra: **Sir Aurelio**, el último Caballero del Farol; **Remedios**, la Cartógrafa; y **Tito**, el niño del número 47.
- **La Abadesa de Sal**: Guardiana opcional de la Capilla sumergida.
- **Sir Aurelio, hueco**: si en su último encuentro lo dejas con su sombra, su armadura vacía sigue caminando y te espera en noches futuras como élite, con un farol apagado. Si la debilitas y le dices su nombre, vuelve como Eco y te ganas el título «Caballero».
- **Cada evento tiene retrato**: el Devoto en el confesionario, el Ahogado en el coro, el mercader en los vasos y la criatura herida del portal. La estatua es tu propio héroe hecho piedra, el charco te devuelve a Ari, quien eras antes del Don, y las dos sombras salen en pareja.

### Sistemas
- **Mapa por carriles**: eliges camino entre nodos enlazados. Hay nodos nuevos: **Cofre**, **Encuentro** (errantes) y **Ruina** (fragmentos).
- **Votos**: al empezar enciendes una vela entre tres. Hay 9 votos y algunos tienen precio.
- **Corrientes**: 10 mutadores, 8 malos y 2 buenos, para la Noche sin fin y la Pesadilla del día.
- **Quiebre**: cada enemigo tiene una coraza en puntos. Cada golpe quita 1 y los eficaces quitan 2. Las Espinas también la pican. A 0, el enemigo queda **Quebrado**: pierde su próxima acción y recibe un 50 % más de daño durante el resto de tu turno y todo el siguiente. Cada vez que se recompone, su coraza crece.
- **Contenido nuevo**: 21 cartas, 12 reliquias, 10 eventos con decisiones difíciles y 10 títulos. En total hay 105 cartas, 28 reliquias, 21 eventos, 21 títulos y 21 Ecos.
- **Enemigos de tono medieval**: Penitente de sal, Monaguillo, Caballero caído y Gárgola. Entran en las zonas en cuanto tienen su sprite.
- **Niveles y atributos**: la Esencia de cada combate te sube de nivel (unos 5 niveles por noche). Cada nivel tu Don sube solo su atributo (Penumbra Mente, Brasa Fuerza, Bastión Vigor, Lazo Velocidad) y te da **2 puntos libres** que repartes con + y −, con vista previa del efecto antes de confirmar:
  - **Vigor**: +2 PV máximos por punto.
  - **Fuerza**: +4 % de daño en golpes y Quemadura por punto.
  - **Guardia**: +2 % de bloqueo y +1 de bloqueo al empezar cada combate por punto.
  - **Mente**: cada 2 puntos, +1 de Sombra al empezar; cada 3, una carta más; cada 6, +1 de energía en el primer turno.
  - **Velocidad**: +2 % de esquivar golpes enemigos por punto (máximo 20 %).
  La insignia «Nv» del marcador abre tu ficha de atributos. El Umbral crece contigo: los enemigos tienen un 3 % más de vida por cada nivel. Con bots, en Travesía y sin progreso, los cuatro Dones ganan entre el 50 % y el 65 % de las noches.
- **Sin parpadeo**: elegir o jugar una carta ya no hace pestañear la pantalla. Ya no se repite la animación de entrada, la luz del combate se pinta en el mismo instante y los personajes siguen su animación sin saltar.
- **Carta ampliada**: mantén pulsada cualquier carta (en combate, recompensas, tienda o mazo) y se ve en grande con sus palabras clave explicadas. Se queda abierta hasta que tocas la pantalla, y la carta no se juega. En el ordenador también funciona con clic derecho.
- **Bitácora de noches** (en la ventana de Estado): tus últimas 10 noches con el Don, el modo, hasta dónde llegaste, quién te venció y el camino que tomaste. Las Travesías llevan un botón **«Repetir»** que vuelve a cargar la misma semilla.
- **Racha de pesadillas**: cuántos días seguidos llevas jugando la Pesadilla del día, con dos logros nuevos (3 y 7 días).
- **Copiar resultado** en la pantalla final: un resumen corto con el camino en iconos (⚔️💀🕯️❓🛒👑), listo para pegar en un chat. En el móvil abre el menú de compartir.
- **11 logros nuevos** (35 en total): ganar una Travesía o la Pesadilla del día, llegar a la vuelta 3 y vencer a 8 Guardianes en la Noche sin fin, quebrar a 10 enemigos en una noche, vencer a la Abadesa, terminar la historia de un errante, completar el Archivo y mantener la racha de pesadillas.
- **Ecos prestados**: si la Pesadilla del día te toca Lazo y todavía no tienes Ecos, esa noche te prestan dos, los mismos para todo el mundo. Así sus cartas no se quedan muertas.
- **Los consejos de Mecha salen en su pantalla**: un consejo de combate que no llegaste a leer ya no aparece en la recompensa ni en la tienda. Espera al siguiente combate.
- **Fondos fuera del combate**: el mapa, los eventos, la hoguera, la tienda y las recompensas muestran detrás el paisaje de la zona, oscurecido para que el texto se lea bien.

### Cartas y móvil
- **Cartas góticas**: marco de metal según la rareza, sello de cera, ilustración teñida y brillo. En el ordenador se inclinan en 3D al pasar el ratón.
- **Combate en móvil**: la mano va en abanico. El primer toque selecciona y amplía la carta, y el segundo la juega. Las cartas con objetivo piden «Toca a un enemigo». El escenario se escala a la pantalla y respeta las zonas seguras.

### Música
- **Banda sonora generativa**: se compone en tiempo real con WebAudio. Lleva arpa punteada, coro de formantes, colchón de órgano, tambores y cuerdas, con reverberación de catedral. Cada zona tiene su modo, su progresión y su tempo. El combate contra un Guardián suena a guerra.

### Equilibrio (bots, sin interfaz, n=24 por Don)

| Don | v6 | v5 (sin progreso) |
|---|---|---|
| Penumbra | 11/24 (46 %) | 45 % |
| Brasa | 10/24 (42 %) | 48 % |
| Bastión | 16/24 (67 %) | 58 % |
| Lazo | 14/24 (58 %) | 53 % |

**Segunda pasada, en Travesía** (cuatro zonas con Alba al final; n=30-40 por fila):

| Don | Sin progreso | Con progreso (rango C, dos Ecos con Vínculo 2) |
|---|---|---|
| Penumbra (78 PV) | 47 % (antes 20 %) | 77 % (antes 57 %) |
| Brasa (78 PV) | 45 % (antes 37 %) | 65 % (antes 60 %) |
| Bastión (66 PV) | 60 % (igual) | 80 % (antes 93 %) |
| Lazo (66 PV) | 38 % con Ecos prestados | 75 % (antes 90 %) |

- **Vida por Don**: Penumbra y Brasa empiezan con 78 PV; Bastión y Lazo, con 66. Se ve en la ficha de cada Don.
- **Brasa empieza con «Brasas»** en el mazo. Casi todas las criaturas de las primeras zonas son de Sombra y le resisten.
- **Las lágrimas de Alba** apagan la mitad de la Quemadura, no toda.
- Los **Ecos prestados** (Lazo fuera de la historia) empiezan con Vínculo 0.

- El mapa por carriles tiene 4 pasos por zona en lugar de 3, y al principio no había hoguera a mitad de zona: Penumbra bajó al 15 %. Ahora puede salir **una hoguera por zona** desde el tercer paso.
- Con el Quiebre, Lazo llegó a ganar 19 de 20. Ahora los golpes de los Ecos ya no pican la coraza.

### Pruebas
- **28 demos × 2 tamaños** (1440×900 y 390×844): 54 capturas sin ningún error de JavaScript.
- Cartas, reliquias y eventos nuevos probados uno a uno. El Quiebre se probó en escritorio y en móvil, y la lectura de botellas y la música, sin excepciones.
- **Historia completa en automático, como un jugador real** (sin modo simulación, con todas las escenas):
  - El **final normal** llega en 2 noches y acaba en los créditos y el gancho del Capítulo II.
  - El **final verdadero** pasa por el segundo duelo con Dorian, la liberación de Lía, las cuatro letras, la carta «Alba», los créditos del amanecer con el desfile de criaturas y el Capítulo II.
  - Ninguna pantalla se queda bloqueada.
- **Los otros modos, también como un jugador real**: tres Travesías, una Pesadilla del día y una Noche sin fin hasta la segunda vuelta, sin excepciones ni pantallas bloqueadas. Cada noche queda en la Bitácora, y los récords y los logros se guardan bien.
- **ZIP para itch** (450 KB): probado dentro de un iframe de otro dominio. Carga, guarda y conserva la partida al recargar.
- **Corregido**: los créditos del final verdadero se colgaban si habías nombrado al Farero, porque el desfile esperaba que todas las criaturas fueran Ecos.
- **Corregido**: los monaguillos que invoca la Abadesa salían invisibles porque aún no tienen sprite. Ahora toman prestado el del Cantor de sal.

## v5: la versión con historia (10 dic 2026)

Umbral pasa a ser un roguelike de cartas con historia, criaturas que se nombran y un final verdadero. Ya se puede publicar en itch.io: los pasos están en [`itch.md`](itch.md).

### Historia
- **Prólogo «La marca»**, cuatro capítulos y un epílogo:
  - Orilla gris.
  - La ciudad anegada.
  - El Campanario.
  - Lo que la Campana llama.
  - Epílogo: Alba.
- **20 escenas** con retratos, fondos propios y texto que se escribe solo. Cada personaje tiene su propio sonido al hablar.
- **Reparto**:
  - Mecha, la llamita guía.
  - Ofelia, que guarda el Faro.
  - Dorian, el rival.
  - Lía, la Tejedora.
  - Nico, tu hermano.
  - Tobías, el Centinela.
  - Alba, la Durmiente.
- **Ganes o pierdas, la historia avanza.** Cada muerte te devuelve al Faro con una escena nueva.
- **El Faro** es el refugio entre noches. Desde ahí se accede a:
  - Las charlas.
  - El Códice.
  - La ventana de Estado.
  - El Mural.
  - El Santuario de Ecos.
- **Guardianes**: Reina Farola (zona I), la Tejedora (zona II), la Campana (zona III) y Alba (zona IV, «el Fondo»).
- **Mural «El nombre perdido»**: las letras A‑L‑B‑A se encienden con estos logros:
  - Nombrar 5 especies.
  - Liberar a Lía.
  - Hacer callar a la Campana.
  - Encontrar al farero en el Fondo.
  
  Con el mural completo puedes decirle su nombre a Alba y llegar al **final verdadero**. En los créditos desfilan las criaturas que nombraste.

### Sistemas
- **Afinidades** en ciclo, de lo que gana a lo que pierde: Sal → Sombra → Brasa → Hierro → Marea → Sal. Un golpe eficaz hace ×1,5 y uno resistido, ×0,75.
- **Nombrar** (✧ o tecla N, cuesta 1 de energía): funciona con criaturas al 35 % de PV o menos, y con élites al 25 %. La criatura sale del combate y entra en el **Códice**, que tiene 22 fichas.
- **Ecos**:
  - Hay 20: 14 especies nombrables y 6 espíritus de invocación.
  - Juegas con un equipo de 2 y puedes hacer **Relevo** una vez por turno.
  - **Evolucionan** al llegar a Vínculo ★4.
  - **Variante brillante**: 1 de cada 50.
- **Cuatro Dones**: Penumbra, Brasa, Bastión y Lazo. Lazo se desbloquea con la historia.
- **Rango del Don** entre partidas, de E a S.
- **Despertar** al llegar al rango Forjado: hay 12 despertares, cada uno con un **Arte final** y su *cut-in* al estilo manga.
- **Progreso fuera de las partidas**:
  - Ventana de **Estado** al estilo manhwa.
  - 11 **títulos**.
  - 24 **logros**.
  - 9 **encargos** diarios.
  - 5 niveles de **Grieta**.
- **Opciones**: sonido, volumen, velocidad de combate y de texto, pantalla completa, lista de atajos, rendirse y volver al título.
- **Tutorial por contexto** y comentarios de Mecha. Los comentarios esperan a que se cierre el tutorial y nunca tapan los botones.

### Equilibrio final (bots, sin interfaz)

| Don | Sin progreso (n=40) | Con progreso, hasta Alba (n=30) |
|---|---|---|
| Penumbra | 18/40 (45 %) | 27/30 (90 %) |
| Brasa | 19/40 (48 %) | 22/30 (73 %) |
| Bastión | 23/40 (58 %) | 21/30 (70 %), o 88 % con dos Ecos defensivos |
| Lazo | 21/40 (53 %) | 21/30 (70 %) |

Sin progreso, las muertes se reparten entre las zonas II y III. Con progreso, **Alba es quien más mata**, como debe ser en un jefe final.

«Con progreso» significa Don en rango C, Despertar y Ecos con Vínculo 2.

Cambios de esta pasada:
- **Bastión** (antes ganaba el 100 %):
  - Represalia: Espinas de 2 a 1.
  - Fortaleza: de 12+3 a 10+2.
  - Contragolpe: de 7+2 a 6+1.
  - Embestida: ahora pierdes la mitad de tu bloqueo al usarla.
  - Despertar Yunque: de +2 a +1.
  - Despertar Erizo: empieza con 3 Espinas en lugar de 4.
- **Penumbra** (antes ganaba el 10 %):
  - Empieza cada combate con 1 de Sombra.
  - Su sombra golpea con 1 más.
  - Manto da 2 de Sombra.
  - Filo oscuro hace 8 o 12.
  - Paso umbrío da 6 de bloqueo.
- **Brasa**: Chispa hace 2 de daño y Llamarada, 8.
- **Eco Centinela**: su bloqueo pasa a 2 + Vínculo (+1 si ha evolucionado).
- **Enemigos normales**:
  - PV: +15 % en la zona II, +30 % en la III y +40 % en la IV.
  - Fuerza: +1 en las zonas II y III, +2 en la IV.
- **Guardianes**:
  - **Reina Farola**: 92 PV. No convoca más de 2 polillas y en la fase 2 gana +1 de Fuerza.
  - **Tejedora**: 120 PV. Enredar aplica 1 de Débil y Tejer cura 4 por capullo.
  - **Campana**: 195 PV y +3 de Fuerza en la fase 3.
- **Alba**:
  - 340 PV y golpes más fuertes en las tres fases.
  - Movimiento nuevo, **Resaca**: la marea se lleva todo tu bloqueo y la mitad de tus Espinas antes de golpear.
  - Al pasar a la fase 3, **sus lágrimas apagan tus Quemaduras**.
  - Ahora cada estilo tiene algo a lo que adaptarse.

### Pruebas y arreglos
- **Recorrido real completo sin ninguna excepción**:
  - Prólogo y elección de nombre.
  - Primera noche entera.
  - Nombrar y que el Eco entre en el equipo.
  - Guardianes con sus escenas.
  - Muerte y vuelta al Faro.
  - Códice, Estado, Mural, Santuario y Opciones.
- **Los 28 modos de demostración** cargan sin errores.
- **Capturas nuevas** en `docs/capturas/`, a 1440×900 y 390×844. Las de la v4 están en `docs/capturas/antiguas/`.
- **ZIP probado como en itch**: dentro de un iframe de otro dominio, a 1280×720, carga, juega y conserva la partida guardada al recargar.
- **Ninguna pantalla se corta** a 1280×720, 960×600 ni 390×844. En un móvil en horizontal aparece el aviso «Gira el móvil».
- **Arreglos destacados**:
  - El tutorial del mapa ya no sigue abierto en el combate.
  - Los comentarios de Mecha ya no tapan botones.
  - La pantalla de runas ya no se queda atascada al redibujarse.
  - El Eco recién nombrado entra solo en el equipo.
  - El desfile de créditos va en orden y se lee bien sobre el amanecer.
  - El fondo del Mural ya no deja ver la puerta del Faro.
  - Las pantallas a sangre ya no dejan bandas laterales.
  - En móvil, Partir y Códice ya no se solapan, y el combate muestra al tercer enemigo.
  - La pantalla final ya cabe en ventanas bajas.

## v4: «darle con todo» (9 dic 2026)

La historia queda para una fase posterior. Esta versión mejora todo lo demás.

### Sonido (sintetizado con WebAudio; no hay archivos de audio)
- Efectos para jugar carta, golpe (más grave cuanto más daño), recibir daño, bloqueo, Sombra, tajo de sombra, quemadura, curación, muerte, cambio de fase (un tañido de campana), monedas, logros y subida de rango.
- Invocación: un sonido de carga y un acorde cuya intensidad depende de la rareza (épico y legendario añaden campana).
- Ambiente: un zumbido grave distinto en cada zona, en el menú, en el Santuario y contra el jefe; contra el jefe, una campana lejana suena de vez en cuando.
- Botón **♪** para silenciar (se recuerda entre sesiones). El audio solo arranca tras el primer clic, como exigen los navegadores.

### Comodidad
- **Guardado automático** en cada paso del mapa, con **Continuar** en la portada. Si cierras a mitad de un nodo, al volver tienes que terminar ese mismo nodo, así que no se puede repetir un combate o un evento cerrando la página.
- **Ver mazo**: botón «Mazo» en la barra superior, o la tecla **D**. En combate, al pulsar Mazo o Descarte ves esas pilas, además de las agotadas.
- **Glosario en las cartas**: al pasar el ratón por encima se explican Sombra, Reserva, Quemadura, Vulnerable, etc. En el móvil aparece al seleccionar la carta.
- **Velocidad ×1 / ×2 / ×3** para las animaciones de combate.
- **Estadísticas al terminar**: daño hecho y recibido, golpe más fuerte, cartas jugadas, turnos, enemigos vencidos y Sombra máxima.

### Contenido
- **Ceniza ✦**: moneda que solo dura la partida. Se gana en cada combate (13–20) y élite (30–40).
- **Mercader**: aparece en el paso 3 (como alternativa a la hoguera) y justo antes del jefe (descansar o comprar). Vende:
  - 3 cartas de tu Don y 1 neutral.
  - 2 reliquias.
  - Olvido: quitar una carta.
  - Vial: +15 PV.
- **5 eventos nuevos** (8 en total):
  - Estatua: −6 PV máx. a cambio de templar 2 cartas.
  - Mesa: +5 PV máx., o +45 de Ceniza.
  - Sombra ajena: reliquia a cambio de la maldición Lastre.
  - Vasos: apuesta.
  - Niño de la campanita: cambias una carta básica por una de tu Don.
- **Lastre**: primera carta de maldición. No se puede jugar; se quita con Olvido.
- **3 enemigos nuevos** con sprite animado propio:
  - **Polilla de ceniza** (zona I): aplica Débil y golpea dos veces.
  - **Devoto sin rostro** (zona II–III): *Bebe tu Sombra* y la convierte en bloqueo; obliga a la Penumbra a gastar la Sombra a tiempo.
  - **Relojero hueco** (élite de la zona III): avisa con un ciclo fijo Tic → Tac → **¡La hora!** (golpe de 22 o más).
- **Grietas 1–5** (dificultad que se abre al ganar). Cada nivel suma los anteriores y da +20 % de esquirlas:
  1. +8 % de PV a los enemigos.
  2. Élites y jefe empiezan con +1 de Fuerza.
  3. Las hogueras curan el 20 %.
  4. La Campana tiene +30 PV.
  5. Empiezas con un Lastre.
- **12 logros** que dan ◈. Se ven en el Santuario y avisan al conseguirse.

### Equilibrio (bots, simulación sin interfaz)

| Estrategia | Victorias |
|---|---|
| Bruto (Penumbra / Brasa / Bastión) | 0/20 · 2/20 · 0/20 |
| Sinergia, Penumbra sin Eco | 12/60 (20 %) |
| Sinergia, Penumbra + Lobo | 18/40 (45 %) |
| Sinergia + Lobo, Grieta 3 | 5/40 |
| Sinergia + Lobo, Grieta 5 | 3/40 |

Primero el Mercader sustituía a un combate del paso 8, y el bot de sinergia bajó del 55 % al 17 %: sin ese combate no reunía la Esencia del rango Forjado (+1 de energía). Por eso el Mercader se movió a los pasos 3 y 9, donde compite con la hoguera y no con un combate. Ahí la tienda ayuda: 25/40 con ella, 17/40 sin ella.

### Verificación
- La prueba completa no lanza ninguna excepción. Comprueba:
  - Partida real sin simulación.
  - Guardar y continuar tras recargar.
  - Visor de mazo.
  - Tienda: compra y olvido.
  - Los 8 eventos.
  - Logros, sonido y glosario.
  - Que la partida guardada se borra al terminar.
- Capturas en `docs/capturas/` a 1440×900 y 390×844. Pantallas nuevas: `nuevos`, `elite`, `tienda`, `fin`, `glosario` y `mazo`.
- Copias de seguridad en el scratchpad: `index.v3.html` (antes de esta versión) e `index.v2.html` (antes de la paleta).
