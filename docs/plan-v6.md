# Umbral v6: «Capítulo I · La Campana Ahogada»

Plan del gran salto pedido el 12 dic 2026. Peticiones del usuario, en orden:
- Sprites de verdad, al estilo grotesco de Blasphemous o el HD-2D de Octopath.
- El personaje debe cambiar según la clase. Referencias: manhua de sombras (sudadera con capucha, llamas violetas, sombra gigante con ojos; pelo plateado, ojos dorados, daga roja, tentáculos negros) y la portada de Shadow Slave (máscara con cuernos).
- Mejorar la historia «con súper sentido»: oscura y enganchante como Hollow Knight o Silksong, fantasía oscura medieval como Blasphemous, no lineal y repartida por el mapa. Un **Capítulo 1** que deje con ganas del 2.
- Rejugabilidad «para jugarlo mil veces»: modo roguelike normal aparte de la historia y un modo infinito.
- Cartas mucho menos básicas, más contenido y una versión móvil de itch mucho mejor.

## Reglas que no cambian
- Nada de nombres, personajes ni aspecto de Shadow Slave, Blasphemous, Hollow Knight u Octopath. Se toma solo el tono y las mecánicas de género.
- La máscara de Penumbra despierta es una **careta de carnaval dominicano** (diablo cojuelo o lechón: cuernitos, espejitos, dientes), no la de Shadow Slave.
- Nada publicado sin pedirlo. El borrador de itch se puede actualizar porque es privado.
- Arte por IA: Google Flow / Nano Banana, imágenes a 0 créditos, en la cuenta del usuario. Se declara en itch, que ya está marcado. Los prompts nunca nombran juegos ni obras.

## 1. Arte
- **Base IA → pixel art por código** (`tools/pixelar.py`): fondo croma, detección de rejilla, paleta común, contorno, limpieza y fotogramas de respiración y vaivén.
- El escultor (`js/escultor.js`) queda para efectos, iconos y extras. Al usuario no le gustaron las figuras humanas esculpidas.
- **Escenario HD-2D**: fondo por zona con capas (lejos borroso, medio nítido, primer plano borroso), rayos de luz, niebla, motas con bokeh, viñeta y bloom en lo emisivo, más luces dinámicas (farol, Mecha, golpes).
- Lista de piezas:
  - Héroe ×4 clases ×2 formas (normal y despierto) más Ari base.
  - La Sombra.
  - 20 criaturas normales con evolución y versión brillante.
  - 6 Ecos espíritu.
  - 6 jefes.
  - 8 retratos.
  - 8 fondos.
  - Arte de cartas.
  - Portada.

## 2. Historia: Capítulo I «La Campana Ahogada»
- **Mundo.** El Umbral guarda lo olvidado por capas: arriba lo reciente (paradas de guagua, juguetes) y abajo lo antiguo, incluido un **reino medieval olvidado, Vísperas**. Su rey temía ser olvidado y fundió **la Campana** con los nombres de sus súbditos. Al sonar, llama a los durmientes. El reino se hundió, todos lo olvidaron, y el rey perdió su propio nombre: **el Rey sin Nombre** (antagonista del Cap. II).
- **La Orden del Farol.** Caballeros que guiaban a los llamados de vuelta con faroles. El Faro de Ofelia es su último bastión, aunque ella no lo sabe.
- **El giro de Ari.** De niño, con fiebre, cayó al Umbral y conoció a **Alba**. Le prometió volver y no olvidar su nombre, y ella le dio una llama para volver: **Mecha**. Al despertar lo olvidó. La marca es esa promesa. Las letras del mural del Faro las rayó Ari de niño.
- **Dorian.** Su Don *Cadena* se lo susurró una voz desde el fondo: el Rey. Es la pista hacia el Cap. II.
- **Historia no lineal**, repartida por el mapa y entre partidas:
  - **Fragmentos** que se encuentran en cualquier orden y se leen en el **Archivo** del Faro:
    - Dibujos de Ari (5).
    - Bitácora del Farero (6).
    - Vitrales de Vísperas (6).
    - Cartas de Dorian a Lía (4).
  - **Errantes** con misiones repartidas en varias partidas:
    - **Sir Aurelio, el último Caballero del Farol**: acaba como Eco legendario o como élite hueca.
    - **Remedios, la Cartógrafa**: vende mapas y lleva a zonas ocultas.
    - **Tito, el niño del número 47**: busca a su madre.
  - **Nodos ocultos**: la Capilla sumergida (jefa opcional **la Abadesa de Sal**) y, tras el final, el Trono vacío.
- **Finales.**
  - Normal: Nico se salva.
  - Verdadero: nombras a Alba.
  - **Gancho del Cap. II** tras los créditos: el trono de sal, la voz del Rey y la cadena de Dorian que tira sola. Cartel «Capítulo II · El Rey sin Nombre».

## 3. Modos
- **Historia**: la campaña.
- **Travesía**: roguelike puro con zonas I–IV, guardianes alternativos, Votos al empezar y **Mareas 0–15** (ascensión por Don). Fragmentos y errantes también aparecen aquí.
- **Marea sin fin**: zonas en bucle sin final, con nivel de Marea creciente y **Corrientes** (mutadores) cada guardián. Récord por Don y **Cartas en botellas** (20 microhistorias).
- **Pesadilla diaria**: semilla por fecha, el mismo Don y las mismas corrientes para todos. Récord del día.
- **Semilla propia**: escribe una semilla para repetir o compartir una partida.

## 4. Sistemas roguelike
- **Votos**: tres velas al empezar, de unas 20 ventajas (algunas con precio).
- **Quiebre**: Guardia en puntos. Cada golpe quita 1, los eficaces 2. A 0 queda *Quebrado*: pierde su acción y recibe +50 %.
- **Contenido nuevo**:
  - +20 cartas.
  - +12 reliquias, entre ellas *Recuerdos malditos*.
  - +10 eventos con decisiones difíciles.
  - +6 enemigos de tono medieval: Penitente de sal, Monaguillo de cera, Caballero ahogado, Gárgola de cal y otros.
  - Guardianes alternativos.
- **Nodos nuevos**: Cofre, Encuentro (errantes) y Ruina (fragmentos).

## 5. Cartas y móvil
- **Cartas**:
  - Marco gótico por tipo y rareza, con filigrana, sello de cera y gema de coste.
  - Ventana de arte grande.
  - Brillo animado en las raras.
  - Inclinación 3D al pasar el cursor.
  - Dorso propio.
- **Móvil en vertical**:
  - Mano en abanico.
  - Tocar abre la carta en grande con «Jugar». Arrastrar hacia arriba la juega y arrastrar a un objetivo apunta.
  - Objetivos grandes, HUD compacto, pantalla completa y safe areas.

## 6. Audio
- Guitarra punteada (Karplus-Strong) en modo frigio, coro de formantes, órgano, campanas y reverberación de catedral generada.

## 7. Cierre
- Equilibrio con bots.
- Pruebas headless sin excepciones.
- Capturas a 1440×900 y 390×844.
- Documentos, ZIP y borrador de itch actualizado, sin publicar.

## Estado (12 dic 2026, mañana)
- **Hecho**: los cuatro modos, Votos, Quiebre, contenido nuevo, nodos Cofre, Errante y Ruina, el Archivo con 29 fragmentos, los tres errantes, la Abadesa, los finales normal y verdadero, el gancho del Capítulo II, cartas góticas, móvil en vertical y audio.
- **Añadido después del plan**: Bitácora de noches con «Repetir semilla», «Copiar resultado», racha de pesadillas, Ecos prestados para Lazo, retratos en los eventos, fondos detrás de las pantallas fuera de combate y 11 logros más (35 en total).
- **Equilibrio**: segunda pasada de bots en Travesía, con vida distinta por Don y «Brasas» en el mazo inicial de Brasa. La tabla está en `novedades.md`.
- **Pruebas**: la historia entera, por los dos finales, y la Travesía, la Pesadilla y la Noche sin fin, jugadas como un jugador real sin excepciones.
- **Falta, por el límite de uso de Flow**: 14 sprites de criaturas y jefes, 8 fondos, 11 ilustraciones de cartas, 10 imágenes del Archivo y algunos personajes. Lista con prioridad y prompts en [`arte-pendiente.md`](arte-pendiente.md). Mientras tanto, el juego usa lo dibujado por código.
