# Umbral: plan de la versión con historia (v5)

**Estado: terminado (10 dic 2026).** Este documento describe el juego tal como quedó. Las cifras de equilibrio están en [`novedades.md`](novedades.md) y la publicación, en [`itch.md`](itch.md).

> «Cada monstruo fue alguien. Recuerda su nombre.»

Roguelike de cartas con historia, criaturas que se coleccionan nombrándolas, afinidades, guardianes por zona, clases que despiertan y un final verdadero. Pensado para publicarse en itch.io.

## Historia

**Premisa.** Una noche aparece una marca en tu muñeca. Al dormir caes en el Umbral, un mar gris donde acaba todo lo que el mundo olvida. Para volver hay que cruzarlo y tocar la Campana. Quien cae y se queda acaba olvidando su nombre y se convierte en una criatura. Por eso las criaturas pueden **nombrarse**: si recuerdan su nombre, dejan de ser monstruos.

**Reparto** (todos originales):
- **Tú**: el nombre lo eliges al empezar (por defecto, «Ari»). Vives con tu hermano pequeño, **Nico**.
- **Mecha**: llamita viva, guía y mascota. Habla mucho, le da miedo el agua y es valiente cuando importa. *Secreto:* es la parte de Alba que todavía quiere despertar.
- **Ofelia Marín**: guarda el Faro, el refugio dentro del Umbral. Te llama «criatura». Hace 40 años tocó la Campana y su marido, **Tobías**, quedó marcado. Tobías es ahora el Centinela hueco.
- **Dorian Vasco**: el rival, con el Don *Cadena*: no nombra a las criaturas, las encadena. Busca a su hermana **Lía**, que es la Tejedora, guardiana de la zona II.
- **Alba, la Durmiente**: hija del farero. Se durmió la noche en que naufragó su padre y nunca despertó. El Umbral es su sueño y la Campana es la del barco: cada vez que suena, llama a alguien para hacerle compañía.

**Estructura.** Como en Hades: cada noche es una partida, y la historia avanza ganes o pierdas.
- **Prólogo, «La Marca»**: habitación, marca, Mecha, eliges nombre y Don, primera noche con tutorial. Termina al despertar en el Faro, donde está Ofelia.
- **Capítulo 1, «Orilla gris»**: se encuentra a Dorian en la zona I. Guardiana: **Reina Farola** (polilla gigante).
- **Capítulo 2, «La ciudad anegada»**: duelo contra el rival Dorian en la zona II. Guardiana: **la Tejedora**, que atrapa cartas en capullos. Si has hecho el duelo, puedes nombrarla «Lía». Dorian libera a sus criaturas y se desbloquea el Don **Lazo**.
- **Capítulo 3, «El Campanario»**: la Campana. La primera vez que la vences, despiertas en casa y Nico tiene la marca. *Giro:* la Campana no te devuelve, te cambia por otra persona.
- **Capítulo 4, «El Fondo»**: se abre una cuarta zona bajo la Campana. Allí encuentras a Nico y te enfrentas a **Alba**.
- **Finales:**
  - *Despertar* (normal): vences a Alba. Nico se salva y la Campana se calla, pero las criaturas siguen perdidas.
  - *Alba* (verdadero): nombras a Alba si el mural del Faro tiene sus 4 letras. Amanece y todos recuerdan; en los créditos desfilan las criaturas que nombraste.
- **Mural «El nombre perdido»** en el Faro: A L B A. Cada letra se enciende con algo:
  1. Nombrar 5 especies distintas.
  2. Liberar a Lía.
  3. Hacer callar a la Campana (vencerla por primera vez).
  4. Encontrar, en el Fondo, «a quien no volvió para la cena»: el farero.
- **Arco secundario de Tobías**: nombrar a un Centinela hueco y hablar después con Ofelia. Ella te regala el **Farolillo del Faro**, una reliquia con la que las hogueras curan 8 PV más.

## Sistemas nuevos

- **Afinidades** (de lo que gana a lo que pierde): Sal → Sombra → Brasa → Hierro → Marea → Sal. «La sal espanta a las sombras».
  - Eficaz: ×1,5. Resiste: ×0,75.
  - Se aplican a tus ataques, a tu sombra y a tus Ecos. Quemaduras y espinas no tienen afinidad, y los ataques enemigos tampoco.
  - Penumbra es Sombra, Brasa es Brasa, Bastión es Hierro y Lazo toma la afinidad de su Eco.
- **Nombrar** (1 de energía; botón ✧ o tecla N):
  - Funciona con una criatura al 35 % de PV o menos (élites al 25 %; jefes no, salvo en momentos de historia: Lía y Alba, con su carta especial).
  - La criatura sale del combate y entra en el **Códice** con su historia. La primera vez se convierte en un Eco disponible; las siguientes, sube su Vínculo.
- **Códice**: especies vistas o nombradas, historia de cada una, tabla de afinidades y porcentaje completado.
- **Ecos**:
  - 20 Ecos: 6 espíritus de invocación más 14 criaturas nombrables. Al nombrar a una criatura nueva, su Eco entra solo en el equipo si queda hueco.
  - **Evolución** al llegar a Vínculo ★4 (tres nombramientos más tras el primero): nombre nuevo, sprite nuevo y más fuerza.
  - **Variante brillante**: 1 de cada 50 criaturas aparece con colores raros y destellos (medido: 386 de 20 000).
  - **Equipo de 2**: uno activo y uno de reserva, con **Relevo** gratuito una vez por turno.
- **Mapa aleatorio** de 3 zonas con guardián al final de cada una (4 zonas en el acto 2). Incluye nodos de historia (!).
- **Rango del Don** entre partidas (E → D → C → B → A → S), con XP por noche y una ventaja por rango.
- **Despertar** dentro de la partida al llegar al rango Forjado: eliges 1 de 2 despertares (los 3 con el Don en rango A), cada uno con un pasivo y un **Arte final** que tiene cut-in estilo manga. Hay 12 en total, 3 por Don.
- **Lazo**: cuarto Don, centrado en los Ecos. Se desbloquea con la historia.
- **Ventana de estado** al estilo manhwa, **títulos**, **encargos diarios**, menú de pausa, volumen, pantalla completa y créditos.
- Más ritmo: aviso de «¡Aparece…!» al empezar cada combate, comentarios de Mecha, líneas de velocidad en los golpes grandes y portadas de capítulo.

## Orden de trabajo (todo hecho ✓)

1. Afinidades, Nombrar, Códice y el nuevo sistema de Ecos (equipo, evolución y brillantes).
2. Mapa aleatorio, guardianes y nodos especiales; equilibrio con los bots.
3. Motor de escenas, retratos, Faro, prólogo, capítulos, Dorian, zona IV, Alba, finales y créditos.
4. Rango del Don, Despertar, Artes finales con cut-in, cartas avanzadas y Lazo.
5. Estado, títulos, encargos, opciones y pausa, y más ritmo.
6. Equilibrio final, pruebas y capturas.
7. Paquete para itch.io: zip, portada de 630×500, textos y lista de pasos.

## Jefe final: cómo pone a prueba cada estilo

Alba (340 PV, tres fases: Marea → Sombra → Sal) tiene una respuesta para cada Don:
- **Abrazo frío**: roba Sombra a Penumbra.
- **Resaca**: se lleva todo el bloqueo y la mitad de las Espinas de Bastión.
- Al pasar a la fase 3, **sus lágrimas apagan las Quemaduras** de Brasa.
- Convoca muñecas y náufragos, que obligan a Lazo a repartir a sus Ecos.

Si el Mural está completo, en la fase 3 aparece en tu mano la carta «Alba» (cuesta 0) para decirle su nombre y llegar al final verdadero.
