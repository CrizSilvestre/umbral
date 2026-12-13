"use strict";
/* ============ guion: escenas, conversaciones del Faro, comentarios y tutorial ============
   Paso de escena: ['quien','expresión','texto'] (quien '' = narración; 4.º elemento opcional = nombre a mostrar)
   u objeto: {bg}, {cap}, {nombre:1}, {f:'bandera'}, {snd}, {fx}, {si|no:'bandera', l:[pasos]}.
   {n} = nombre del jugador. El texto evita marcar género en quien juega. */
const CAPITULOS=[{n:'Prólogo',t:'La marca'},{n:'Acto I',t:'Orilla gris'},{n:'Acto II',t:'La ciudad anegada'},{n:'Acto III',t:'El Campanario'},{n:'Acto IV',t:'Lo que la Campana llama'},{n:'Epílogo',t:'Alba'}];
const CAP2={n:'Capítulo II',t:'El Rey sin Nombre'};
const QUIEN={mecha:'Mecha',ofelia:'Ofelia',dorian:'Dorian',nico:'Nico',lia:'Lía',alba:'Alba',farero:'Tomás',rey:'???'};
const VOZ={tu:430,mecha:760,ofelia:300,dorian:250,nico:660,lia:560,alba:620,farero:210,rey:120};
const COLQ={mecha:'#ffd25a',ofelia:'#8fb6cf',dorian:'#9fb4c8',nico:'#86c26f',lia:'#f04f78',alba:'#8fd3ff',farero:'#f0c27a',rey:'#b07bff'};

const GUION={
 prologo:[
  {bg:'cuarto'},{cap:0},
  ['','','Es tarde. Tu hermano Nico se durmió hace rato, abrazado a su ballena de peluche.'],
  ['','','Tú no puedes dormir. Te pica la muñeca.'],
  ['','','Cuando miras, hay una marca que antes no estaba: un círculo cruzado por una raya, como un ojo cerrado.'],
  {snd:'campanada'},
  ['','','A lo lejos suena una campana. Por aquí cerca no hay ninguna iglesia.'],
  ['mecha','s','¡Ay! ¡Ay, ay, ay! ¿Me ves? ¿De verdad me ves?'],
  ['','','Encima de tu mesita flota una llamita del tamaño de un puño. Tiene ojos. Te está mirando.'],
  ['mecha','f','¡Me ves! Perfecto. Bueno, perfecto no: si me ves es que tienes la marca. Y si tienes la marca, esta noche te vas al Umbral.'],
  ['tu','s','¿Al qué?'],
  ['mecha','n','Al Umbral. El sitio adonde va a parar todo lo que el mundo olvida. Paraguas, calcetines, canciones… y gente.'],
  ['mecha','t','La gente que se queda allí demasiado tiempo olvida su nombre. Y quien olvida su nombre se convierte en… bueno. Ya verás.'],
  ['mecha','n','Yo me llamo Mecha. Guía oficial del Umbral. Más o menos oficial. ¿Y tú cómo te llamas?'],
  {nombre:1},
  ['mecha','f','¡{n}! Qué nombre tan bueno. Agárralo fuerte, que allí abajo es lo primero que se pierde.'],
  ['mecha','n','Escucha: en el Umbral se pelea con cartas. No me preguntes por qué. El Umbral es así de raro.'],
  ['mecha','n','Y al cruzar te darán un Don: un poder que es solo tuyo. Elige con el corazón.'],
  ['','','Te pesan los párpados. La campana vuelve a sonar, esta vez más cerca.'],
  ['tu','t','Nico…'],
  ['mecha','n','Tu hermano está bien. Esta noche la campana te llama a ti.'],
  {f:'prologo'}
 ],
 faro1:[
  {bg:'faro'},
  ['','','Abres los ojos sobre un suelo de madera que huele a sal.'],
  ['','','Encima de ti da vueltas una lámpara enorme. Una señora con gafas te mira como quien mira una gotera.'],
  ['ofelia','n','Vaya. Otra criatura que la campana arrastra hasta mi puerta.'],
  ['tu','s','¿Dónde…?'],
  ['ofelia','n','En el Faro. Lo único que alumbra en todo el Umbral. Aquí no entra nada que yo no invite.'],
  ['mecha','f','¡Ofelia! Te presento a {n}. ¡Ha aguantado una noche entera!'],
  ['ofelia','n','Ya lo veo. Escúchame bien, que no me gusta repetir: mientras lleves la marca, cada noche volverás al Umbral.'],
  ['ofelia','n','Para quitártela hay que bajar hasta el final y hacer callar a la Campana.'],
  ['tu','n','¿Y si no llego?'],
  ['ofelia','t','Entonces el Faro te recogerá y volverás a intentarlo. Otra noche, y otra. Hasta que llegues… o hasta que se te olvide quién eras.'],
  ['ofelia','n','Esas criaturas con las que peleas fueron gente. Si las debilitas lo bastante, puedes recordarles su nombre.'],
  ['mecha','f','¡Nombrar! Es lo mejor de todo. Cuando una criatura recuerda su nombre deja de ser un monstruo y se viene contigo como Eco.'],
  ['ofelia','n','Una cosa más. Mira esa pared.'],
  ['','','En la pared hay un mural comido por la humedad. Se adivinan cuatro letras, todas apagadas.'],
  ['ofelia','t','Nadie sabe qué nombre es. Estaba aquí antes que yo. Dicen que el día que se encienda, el Umbral podrá despertar.'],
  ['mecha','s','¡Uh! Un misterio. Me encantan los misterios. Menos los que dan miedo. Que son casi todos.'],
  ['ofelia','n','Descansa, criatura. Cuando quieras, la puerta del Faro da a la Orilla gris.'],
  {cap:1}
 ],
 dorian1:[
  {bg:'orilla'},
  ['','','Entre la niebla, alguien arrastra una cadena. Al otro extremo, un perro de humo gime bajito.'],
  ['dorian','n','Mira tú. Otro marcado.'],
  ['mecha','e','¡Eh, tú! ¡Suelta a ese perro!'],
  ['dorian','n','¿Soltarlo? Me ha costado dos noches atraparlo. Las criaturas no se nombran, llamita. Se encadenan. Así no se te escapan.'],
  ['tu','e','Ese perro fue alguien.'],
  ['dorian','e','Y yo también, y aquí me tienes. Me llamo Dorian Vasco. Busco a alguien y no necesito compañía.'],
  ['dorian','n','Un consejo gratis: no te encariñes con nada de lo que encuentres aquí. El Umbral te lo quita todo.'],
  ['','','Se aleja hacia la niebla. La cadena se oye durante mucho rato.'],
  ['mecha','t','Qué chico tan triste.'],
  ['tu','n','¿Triste? Parecía enfadado.'],
  ['mecha','n','Es lo mismo, pero por fuera.'],
  {f:'dorian1'}
 ],
 reina_pre:[
  {bg:'orilla'},
  ['','','La niebla se abre. En mitad de la orilla hay una lámpara antigua, grande como una casa, rodeada de polillas.'],
  ['mecha','s','Oh, no. Oh, no, no, no. Es la Reina Farola. La guardiana de la Orilla gris.'],
  ['mecha','n','Su luz atrae a todo lo que se pierde. Si la vences, podremos bajar a la ciudad.'],
  ['mecha','f','¡Ánimo, {n}! Y si puedes, no me acerques a sus polillas, que tengo complejo de vela.']
 ],
 reina1:[
  {bg:'orilla'},
  ['','','La lámpara se apaga con un suspiro. Las polillas se deshacen como ceniza.'],
  ['mecha','f','¡Lo hiciste! ¡La Reina Farola!'],
  ['','','Bajo los restos de la lámpara aparece una escalera que se hunde en el agua.'],
  ['mecha','t','Ahí abajo está la ciudad anegada. Una ciudad entera que el mundo olvidó. Hay que… mojarse.'],
  ['mecha','s','Yo soy una llama. ¿Te he dicho alguna vez que soy una llama?'],
  {f:'reina1'},{cap:2}
 ],
 dorian2_pre:[
  {bg:'ciudad'},
  ['dorian','n','Otra vez tú. Llegas muy lejos para alguien que va repartiendo nombres por ahí.'],
  ['tu','n','¿Qué buscas aquí abajo, Dorian?'],
  ['dorian','e','No es asunto tuyo.'],
  ['dorian','n','La guardiana de esta zona, la Tejedora, no deja pasar a nadie. Tengo que ser yo quien la alcance.'],
  ['dorian','e','Así que apártate. O mejor: demuéstrame que tu manera sirve para algo.'],
  ['mecha','s','¡Quiere pelear! ¡Con cadenas! ¡{n}, esto no me gusta nada!']
 ],
 dorian2_post:[
  {bg:'ciudad'},
  ['dorian','t','…Tch. Tu manera funciona.'],
  ['dorian','t','La Tejedora es mi hermana. Lía. Una noche se durmió tejiéndome una bufanda y ya no despertó.'],
  ['dorian','t','Llevo meses intentando sacarla con cadenas. Solo consigo que teja más fuerte.'],
  ['tu','n','Entonces dile su nombre.'],
  ['dorian','t','Ya lo intenté. A mí no me escucha. Quizá a alguien que nombra…'],
  ['dorian','n','Si llegas hasta ella, cuando esté débil, dile «Lía». Por favor.'],
  ['','','Es la primera vez que Dorian dice «por favor». Por la cara que pone, a él también le sorprende.'],
  {f:'dorian2'}
 ],
 tejedora_pre:[
  {bg:'ciudad'},
  ['','','En la plaza mayor de la ciudad anegada, una red de hilos rojos cubre las fachadas de punta a punta.'],
  ['','','En el centro, una figura enorme teje sin parar. Cada puntada hace temblar el agua.'],
  ['mecha','t','La Tejedora. Dicen que lo que cae en su red ya no sale.'],
  ['mecha','n','Cuidado con tus cartas, {n}. Le gusta guardarse cosas en capullos. Rompe el capullo y la recuperas.'],
  {si:'dorian2',l:[['tu','n','Dorian dijo que se llama Lía. Cuando esté débil, se lo diré.']]}
 ],
 lia:[
  {bg:'ciudad'},
  ['','','Dices su nombre. Todos los hilos rojos se quedan quietos a la vez.'],
  ['lia','s','…¿Lía?'],
  ['lia','t','Hacía tanto que nadie me llamaba así… Estaba tejiendo una bufanda. Tenía que terminarla antes del invierno.'],
  ['dorian','s','¡Lía!'],
  ['','','Dorian llega corriendo por el agua, sin cadena. La red entera se deshace en hilo suelto.'],
  ['lia','f','Dori. Qué alto estás. Tienes cara de no haber dormido nada.'],
  ['dorian','t','Es que no he dormido nada.'],
  ['lia','n','Gracias por traerme mi nombre, {n}. Toma: es lo único que me dio tiempo a terminar.'],
  ['','','Te ata una pulsera roja en la muñeca, justo encima de la marca.'],
  ['dorian','n','Voy a soltarlos. A todos los que encadené. Tenías razón.'],
  ['dorian','f','Y oye: si algún día quieres pelear junto a tus criaturas y no delante de ellas, búscame en el Faro. Te enseñaré el Lazo.'],
  ['mecha','f','¡Es lo más bonito que he visto en el Umbral! Y una vez vi un pez con sombrero.'],
  {f:'lia'},{f:'tejedora1'},{cap:3}
 ],
 tejedora1:[
  {bg:'ciudad'},
  ['','','La Tejedora se encoge entre sus hilos y deja de tejer. Por un momento parece una chica muy cansada.'],
  ['mecha','t','Ha susurrado algo. Muy bajito. Como un nombre.'],
  {no:'dorian2',l:[['tu','n','No sé quién es. Pero alguien la estará buscando.']]},
  {si:'dorian2',l:[['tu','t','Lía… Tenía que habérselo dicho. La próxima vez.']]},
  ['','','Detrás de la red rota, una torre negra sube hasta un cielo sin estrellas: el Campanario.'],
  {f:'tejedora1'},{cap:3}
 ],
 campana_pre:[
  {bg:'campanario'},
  ['','','Lo alto del Campanario. El viento huele a mar, aunque aquí no hay mar.'],
  ['','','Una campana de barco, enorme y verde de óxido, cuelga de una cadena que se pierde en la oscuridad.'],
  ['mecha','s','Es esa. La que te llamó.'],
  ['mecha','t','{n}… si la haces callar, despertarás. Eso dice todo el mundo.'],
  ['mecha','n','Yo no puedo ir contigo al otro lado. Así que si ganas… adiós, supongo.'],
  ['tu','t','Mecha…'],
  ['mecha','f','¡Nada de caras largas! ¡A por ella!']
 ],
 campana1:[
  {bg:'campanario'},{snd:'campanada'},
  ['','','La Campana se parte en dos. El último tañido dura muchísimo.'],
  {fx:'blanco'},{bg:'cuarto'},
  ['','','Abres los ojos en tu cama. Es de día. La marca de tu muñeca ha desaparecido.'],
  ['','','Se te escapa la risa. Lo has conseguido.'],
  ['','','Entonces oyes a Nico. Está llorando.'],
  ['nico','t','Me pica la muñeca. Tengo un dibujo raro y no se quita.'],
  ['','','En su muñeca hay una marca: un círculo cruzado por una raya, como un ojo cerrado.'],
  ['','','Esa noche, Nico se duerme enseguida. Y por la mañana no se despierta.'],
  ['','','Cuando cierras los ojos a su lado, la marca vuelve a tu muñeca. Como si nunca se hubiera ido.'],
  {bg:'faro'},
  ['ofelia','t','Así que ya lo sabes. La Campana no te devuelve a casa, criatura. Te cambia por otra persona.'],
  ['ofelia','t','Hace cuarenta años yo también la hice callar. Y esa noche fue Tobías, mi marido, quien se quedó dormido.'],
  ['tu','e','¿Y no hiciste nada?'],
  ['ofelia','t','Lo busqué durante años. Hasta que me quedé aquí, encendiendo la luz por si algún día encontraba el camino de vuelta.'],
  ['mecha','n','Bajo el Campanario hay algo más. Un sitio adonde ni yo me atrevo a bajar: el Fondo.'],
  ['mecha','n','Si tu hermano está en alguna parte, está ahí.'],
  ['tu','e','Entonces bajaré.'],
  {f:'campana1'},{cap:4}
 ],
 fondo1:[
  {bg:'fondo'},
  ['','','Bajas por la cadena de la Campana durante lo que parecen horas.'],
  ['','','Abajo no hay agua ni suelo: solo juguetes flotando, una mesa puesta para dos y una cama con sábanas de flores.'],
  ['mecha','t','Esto es… el cuarto de alguien.'],
  ['mecha','s','Lo conozco. No sé de qué, pero lo conozco.'],
  {f:'fondo1'}
 ],
 nico_fondo:[
  {bg:'fondo'},
  ['','','Sentado en la cama de flores, Nico juega junto a una niña dormida. Le cepilla el pelo con muchísimo cuidado.'],
  ['nico','f','¡{n}! Mira, ella es… no sé cómo se llama. No se despierta nunca, pero no le importa que le hable.'],
  ['tu','t','Nico, tenemos que irnos.'],
  ['nico','t','Pero si me voy, se queda sola. La campana dice que está muy sola.'],
  ['','','La niña dormida aprieta los párpados. El agua del Fondo se agita.'],
  ['mecha','t','Es ella. La que sueña todo esto.'],
  ['mecha','t','Y yo… creo que soy un trocito de ella. El trocito que quería despertarse.'],
  ['tu','s','¿Mecha?'],
  ['mecha','f','¡Luego lo hablamos! Primero, a sacar a tu hermano de aquí.'],
  {f:'nico'}
 ],
 farero:[
  {bg:'fondo'},
  ['','','El viejo farero deja caer la linterna. Por primera vez en muchos años, alguien lo llama por su nombre.'],
  ['farero','t','Tomás… Sí. Me llamaba Tomás.'],
  ['farero','t','Salí al mar en plena tormenta a buscar un barco perdido. Le prometí a mi niña que volvería para la cena.'],
  ['farero','t','Ella me esperó despierta. Luego se quedó dormida. Y luego ya no quiso despertar.'],
  ['farero','n','Se llama Alba. Si llegas hasta ella, díselo. A mí ya no me oye.'],
  ['','','Muy lejos, en el Faro, una letra del mural se enciende.'],
  {f:'farero'}
 ],
 alba_pre:[
  {bg:'fondo'},
  ['','','La niña abre los ojos. Son del color del mar antes de una tormenta.'],
  ['alba','s','¿Tú también te vas a ir?','La niña'],
  ['alba','t','Todos se van. Papá se fue. Por eso hago sonar la campana: para que venga alguien.','La niña'],
  ['alba','t','Si te quedas, no tendré miedo.','La niña'],
  ['tu','n','No puedo quedarme. Y Nico tampoco.'],
  ['alba','s','Entonces no te dejaré ir.','La niña'],
  {si:'mural',l:[['mecha','n','{n}… el mural. Las cuatro letras. Ya sabes cómo se llama. Cuando esté débil, díselo.']]},
  {no:'mural',l:[['mecha','s','¡Aquí viene, {n}!']]}
 ],
 final_normal:[
  {bg:'fondo'},
  ['','','La niña se hunde otra vez en el sueño, muy despacio. El Fondo se queda en silencio.'],
  ['','','Nico corre hacia ti y te abraza tan fuerte que casi te tira al suelo.'],
  ['nico','f','¡Sabía que vendrías!'],
  ['','','Arriba, muy arriba, la Campana deja de sonar.'],
  {bg:'cuarto'},
  ['','','Despiertas. Nico ronca a tu lado. En su muñeca y en la tuya no queda ninguna marca.'],
  ['','','Pero esa noche, al cerrar los ojos, oyes una campana muy lejos. Solo una vez. Como si alguien preguntara si sigues ahí.'],
  ['mecha','t','(Ella sigue sola, {n}. Y las criaturas siguen sin nombre.)'],
  ['mecha','n','(El mural del Faro… cuatro letras. Si se encienden todas, quizá…)'],
  {f:'final1'}
 ],
 cap2:[
  {bg:'vacio'},
  ['','','Muy abajo, más abajo que el Fondo, donde el Umbral guarda lo que el mundo olvidó hace siglos, hay un salón inundado de sal.'],
  ['','','En el centro hay un trono. En el trono, alguien sin cara.'],
  ['','','La corona le resbala de la cabeza. No la sujeta. Hace mucho que no recuerda para qué sirve.'],
  {snd:'campanada'},
  ['rey','n','Alguien ha callado mi Campana.','Una voz'],
  ['rey','n','Fundí en ella mil nombres para que nadie me olvidara. Y ahora suena hueca.','Una voz'],
  ['rey','t','Dime, tú que llevas la marca… ¿tú recuerdas el mío?','Una voz'],
  {bg:'cuarto'},
  ['','','Lejos de allí, en un cuarto cualquiera, Dorian se despierta de golpe.'],
  ['','','La cadena de su muñeca tintinea sola. Tira hacia abajo, hacia el suelo, como un perro que ha olido algo.'],
  ['dorian','s','No. Otra vez no.'],
  ['rey','n','Ven, Dorian. Todavía me debes un nombre.','Una voz'],
  {f:'cap2'}
 ],
 final_rep:[
  {bg:'fondo'},
  ['','','La niña vuelve a dormirse. Otra vez. La campana sigue sonando, muy lejos.'],
  ['mecha','t','Así no, {n}. Hay que encender el mural entero.']
 ],
 final_alba:[
  {bg:'fondo'},
  ['','','Dices su nombre.'],
  ['alba','s','…Alba.'],
  ['alba','t','Me llamo Alba. Papá me lo decía cada mañana: «Buenos días, Alba».'],
  ['alba','s','…Espera. A ti te conozco.'],
  ['alba','t','Ya estuviste aquí una vez. Tenías fiebre y llorabas porque no encontrabas la puerta.'],
  {fx:1},
  ['','','Y de pronto lo recuerdas: el termómetro enorme, la cama que daba vueltas, una puerta sin pared por la que se colaba una luz azul.'],
  ['','','Una niña de pelo larguísimo te cogió de la mano y te enseñó el camino de vuelta.'],
  ['alba','f','Te di a Mecha para que no te perdieras al volver. Y tú me prometiste dos cosas.'],
  ['alba','t','Que volverías. Y que nunca olvidarías mi nombre.'],
  ['tu','t','Lo olvidé.'],
  ['alba','f','Pero lo escribiste en la pared del Faro, letra por letra. Por si acaso.'],
  ['mecha','s','El mural… Lo pintaste tú, {n}. Y yo me quedé a tu lado desde aquella fiebre. Todos estos años, esperando a que volvieras a verme.'],
  {si:'set_dibujos',l:[['','','En tu bolsillo hay un dibujo de creyón muy arrugado: dos meñiques enganchados. Se lo das. Alba lo mira mucho rato y sonríe.']]},
  ['alba','f','Has tardado mucho. Pero has vuelto.'],
  ['','','La marca de tu muñeca se apaga despacio, como una promesa que por fin se cumple.'],
  ['farero','f','Buenos días, Alba.'],
  ['','','El farero está a su lado. Esta vez ha llegado a tiempo para la cena.'],
  ['alba','f','Papá.'],
  ['mecha','f','Por fin. Por fin, por fin, por fin.'],
  ['','','Mecha flota hasta Alba y se le mete en el pecho, como una vela que vuelve a su farol.'],
  ['alba','f','Gracias por acompañarme todo este tiempo, Mecha. Y gracias a ti, {n}.'],
  ['alba','f','Ya no hace falta que suene la campana.'],
  {bg:'amanecer'},
  ['','','Amanece en el Umbral por primera vez.'],
  ['','','Una a una, las criaturas que nombraste se levantan, se sacuden la sal y la sombra y echan a andar hacia la luz.'],
  ['','','En la puerta del Faro, Ofelia espera. A su lado hay un hombre alto con un casco abollado bajo el brazo.'],
  ['ofelia','f','Llegas tarde, Tobías. Cuarenta años tarde.'],
  ['','','Y se echa a reír. Hacía cuarenta años que no se reía.'],
  ['','','Y tú despiertas.'],
  {f:'alba'},{f:'final1'}
 ],
 ofelia_tobias:[
  {bg:'faro'},
  ['ofelia','n','Me han contado que nombraste a un Centinela. Que se llamaba Tobías.'],
  ['ofelia','t','…'],
  ['ofelia','t','Era mi marido. Hace cuarenta años que lo busco por esa orilla.'],
  ['ofelia','t','Si te lo vuelves a encontrar, dile que sigo encendiendo la luz. Él sabrá qué significa.'],
  ['ofelia','n','Y llévate esto. Un trocito de la luz del Faro, para las noches más oscuras.'],
  {f:'tobias2'}
 ]
};

/* conversaciones del Faro: la primera que cumple su condición y no se ha visto */
const CHARLAS={
 mecha:[
  {id:'m1',si:()=>flag('noche1'),l:[['mecha','f','¡{n}! ¿Sabes qué es lo mejor del Faro? Que aquí no llueve.'],['mecha','n','¿Y lo peor? Que aquí no llueve y yo no tengo nada que apagar. Digo, que hacer.'],['mecha','n','Un consejo: cuando una criatura esté muy débil, prueba a nombrarla. Verás qué cara pone.']]},
  {id:'m_af',si:()=>flag('noche1'),l:[['mecha','n','¿Te has fijado en el símbolo que hay junto al nombre de cada criatura? Es su afinidad.'],['mecha','n','La Sal espanta a la Sombra. La Sombra se traga la Brasa. La Brasa funde el Hierro. El Hierro parte la Marea. Y la Marea disuelve la Sal.'],['mecha','f','Si tu golpe es eficaz hace la mitad más de daño. ¡Y si no, se queda corto! Lo tienes todo en el Códice.']]},
  {id:'m_ecos',si:()=>Object.keys(M.codice.nom).length>=1,l:[['mecha','f','¡Ya tienes Ecos de verdad! Puedes llevar dos cada noche: uno pelea y el otro espera.'],['mecha','n','Con el Relevo los cambias. Es gratis una vez por turno, y cambiar de Eco también cambia la afinidad de sus golpes.'],['mecha','s','Y si nombras a una criatura que ya conoces, vuestro Vínculo crece. ¡Con Vínculo ★4 evolucionan!']]},
  {id:'m_reina',si:()=>flag('reina1'),l:[['mecha','t','¿Bajar a la ciudad anegada? ¿Con agua? Vale. Vale.'],['mecha','f','Soy valiente. Soy una llama valiente. Una llama valiente e impermeable.']]},
  {id:'m_lia',si:()=>flag('lia'),l:[['mecha','f','¡Dorian y Lía se quedan en el Faro! Ofelia les ha dado mantas. Ofelia nunca le da mantas a nadie.']]},
  {id:'m_campana',si:()=>flag('campana1'),l:[['mecha','t','Lo de Nico… lo siento muchísimo.'],['mecha','e','Pero lo vamos a sacar de ahí. Te lo prometo por mi pabilo.']]},
  {id:'m_nico',si:()=>flag('nico'),l:[['mecha','t','Allí abajo dije algo raro, ¿verdad? Lo de ser un trocito de ella.'],['mecha','n','No sé de dónde me salió. Pero cada vez que miro el mural, me pica la llama.']]},
  {id:'m_final',si:()=>flag('final1')&&!flag('alba'),l:[['mecha','t','Las criaturas siguen ahí abajo. Y ella también.'],['mecha','e','No sé tú, pero yo no pienso dejarlo así.']]},
  {id:'m_alba',si:()=>flag('alba'),l:[['mecha','f','¿Sigo aquí? ¡Sigo aquí! Creo que una parte de mí se quedó con Alba y otra parte se quedó contigo.'],['mecha','f','Mejor. Así tengo dos casas.']]}
 ],
 ofelia:[
  {id:'o1',si:()=>flag('noche1'),l:[['ofelia','n','Si vuelves con sal hasta las orejas, te sacudes en la puerta.'],['ofelia','n','Y no le hagas caso a Mecha cuando diga que el agua no muerde. El agua muerde.']]},
  {id:'o_mural',si:()=>flag('noche1'),l:[['ofelia','n','Cuatro letras. He probado mil nombres en esa pared y ninguno enciende nada.'],['ofelia','t','Quizá no se trata de adivinarlo. Quizá hay que ganárselo.']]},
  {id:'ofelia_tobias',escena:1,si:()=>flag('tobias')&&!flag('tobias2'),l:null},
  {id:'o_campana',si:()=>flag('campana1'),l:[['ofelia','t','Ahora ya sabes lo mismo que yo. Lo siento, criatura.'],['ofelia','n','Pero yo nunca aprendí a nombrar. Tú sí.']]},
  {id:'o_final',si:()=>flag('final1')&&!flag('alba'),l:[['ofelia','f','Has traído a tu hermano de vuelta. Bien hecho.'],['ofelia','n','Pero mira el mural. Todavía no ha amanecido.']]},
  {id:'o_alba',si:()=>flag('alba'),l:[['ofelia','f','Tobías ha vuelto. Ronca como un barco viejo.'],['ofelia','f','Estoy contentísima. No se lo digas.']]}
 ],
 dorian:[
  {id:'d1',si:()=>flag('lia'),l:[['dorian','n','Lía no para de tejer. Ahora le hace una bufanda a Ofelia, y Ofelia finge que no le hace ilusión.'],['dorian','n','Sobre el Lazo: tus criaturas pelean mejor si te fías de ellas. Haz Relevo, dales órdenes. No las uses de escudo.'],['lia','f','Y ponte la pulsera, {n}. Da suerte. Bueno, da 2 de daño, que es casi lo mismo.']]},
  {id:'d_campana',si:()=>flag('campana1'),l:[['dorian','t','Me he enterado de lo de tu hermano.'],['dorian','n','Yo tardé meses en encontrar a Lía. Tú no vas a tardar tanto. Te lo digo yo.']]},
  {id:'d_final',si:()=>flag('final1')&&!flag('alba'),l:[['lia','n','¿Sabes? La niña del Fondo me contaba cuentos en sueños.'],['lia','t','Siempre los empezaba igual: «Buenos días…», y luego se callaba, como si se le hubiera olvidado su propio nombre.']]}
 ],
 nico:[
  {id:'n1',si:()=>flag('final1'),l:[['nico','f','¡Así que aquí es adonde venías por las noches!'],['nico','f','Ofelia me ha dado galletas de sal. Están malísimas. Me he comido seis.'],['nico','t','Oye… ¿la niña del Fondo sigue sola?']]},
  {id:'n2',si:()=>flag('alba'),l:[['nico','f','¡Alba me ha enseñado a hacer nudos marineros! Mira: este se llama as de guía.'],['nico','s','…Bueno, me ha salido un lazo. Pero es un lazo muy fuerte.']]}
 ]
};
const OCIOSAS={
 mecha:[['f','¿Sabías que las polillas me miran raro? Creo que les gusto.'],['n','Ofelia dice que hablo mucho. Yo digo que ella habla poco. Entre las dos hacemos una persona normal.'],['f','Hoy me siento brillante. Bueno, como siempre.'],['n','¿Ya has mirado el Códice? Cada criatura tiene su historia.']],
 ofelia:[['n','El café de aquí sabe a sal. Todo sabe a sal.'],['n','Cierra la puerta al salir, criatura. Entra niebla.'],['n','No toques la lámpara. Quema, gira y es más vieja que yo.']],
 dorian:[['n','No me mires así. Ya no llevo cadenas.'],['f','Lía dice que sonría más. Estoy sonriendo.'],['n','Haz Relevo antes de que te hagan daño, no después.']],
 nico:[['f','¡Cuando sea mayor quiero tener un Eco que sea un perro!'],['n','Ofelia ronca. Mecha también. Las llamas roncan, ¿lo sabías?']]
};
/* lo que te dicen al volver al Faro después de perder */
const MUERTES={
 0:[['ofelia','n','La Orilla gris no perdona a quien se distrae.'],['mecha','e','¡Esa polilla hizo trampa! Seguro.']],
 1:[['ofelia','n','La ciudad anegada te ha tragado. Sacúdete, que me mojas el suelo.'],['mecha','t','Mucha agua. Muchísima agua.']],
 2:[['ofelia','n','El Campanario. Casi la oyes, ¿verdad? Otra noche.'],['mecha','n','La próxima vez subimos más rápido.']],
 3:[['mecha','t','El Fondo… Mañana bajaremos otra vez.'],['ofelia','t','Nadie dijo que fuera fácil sacar a alguien de ahí.']],
 reina:[['mecha','s','La Reina Farola me deslumbra solo de recordarla.']],
 tejedora:[['ofelia','n','Te ha enredado bien, criatura. Rompe antes los capullos.']],
 campana:[['mecha','n','Casi. Casi, casi. La próxima vez es la buena.']],
 alba:[['mecha','t','Ella no quiere hacerte daño. Solo quiere que no te vayas.']],
 dorian:[['mecha','e','¡Ese Dorian! La próxima vez le apagamos las cadenas.']]
};
/* comentarios de Mecha durante los combates ({n} = tu nombre, {x} = otro nombre) */
const BARKS={
 inicio:['¡Vamos allá, {n}!','Tú pegas, yo ilumino.','No mires a los ojos al de los ojos.','¡Esta vez sí!','Respira. Mira sus intenciones. Y dale.'],
 guardian:['¡Es grande! ¡Es enorme!','Respira hondo. Yo no puedo, soy una llama, pero tú sí.','Este es el guardián de la zona. ¡Con todo!'],
 vida:['¡{n}! ¡Cuidado!','Esto se pone feo… ¡bloquea!','¡Tú puedes, {n}!'],
 nombrar:['¡Ha recordado su nombre! ¡{x}!','¡{x}! Qué nombre tan bonito.','Uno menos que es monstruo. ¡Bienvenido, {x}!'],
 nuevo:['¡{x} se viene contigo!','¡Tienes un Eco nuevo!'],
 eficaz:['¡Eficaz! ¡Así se hace!','¡Eso le ha dolido de verdad!','¡Justo en su afinidad!'],
 resiste:['Eso le hace cosquillas… prueba con otra afinidad.'],
 brillo:['¡¿Has visto eso?! ¡Brilla! ¡Nómbralo, nómbralo!'],
 nombrable:['¡Está débil y empieza a recordar! ✧ Nombrar (tecla N).','¡Ahora! ¡Dile su nombre!'],
 arte:['¡¿Qué es ESO?!','¡Increíble, {n}!','¡Eso ha sido de portada!'],
 relevo:['¡Cambio! ¡Te toca, {x}!','¡Relevo!'],
 despertar:['¡Tu Don ha despertado! ¡Brillas más que yo!']
};
/* tutorial de la primera noche: lo dice Mecha una sola vez */
const TUTO={
 cartas:'Cada carta cuesta energía: son los orbes de arriba. Toca una carta y luego a la criatura. Cuando no puedas más, pulsa «Fin de turno» (tecla E).',
 intencion:'Encima de cada criatura ves lo que hará en su turno. ⚔ es daño. Gana bloqueo ⛨ para frenarlo.',
 sombra:'Tu sombra pelea sola: al final de cada turno golpea con tanta fuerza como Sombra tengas, más 1.',
 brasa:'La Quemadura les quita vida al empezar su turno. Y se va apagando: ¡aviva el fuego!',
 bastion:'Con Espinas, quien te golpea se hace daño. Tu bloqueo es tu mejor arma.',
 lazo:'Tus golpes tienen la afinidad de tu Eco activo. Con Relevo (R) cambias de Eco y de afinidad.',
 nombrar:'¡Esa criatura está débil y empieza a recordar! Pulsa ✧ Nombrar (tecla N): cuesta 1 de energía y se vendrá contigo.',
 afinidad:'¡Eficaz! Cada criatura tiene una afinidad: mira el símbolo junto a su nombre. Si tu golpe le gana, hace un 50 % más.',
 mapa:'Este es el camino de esta noche. Elige por dónde ir. Al final de cada zona espera un Guardián.',
 relevo:'Llevas dos Ecos. El activo actúa al final de tu turno. Con Relevo (R) los cambias, gratis una vez por turno.',
 eco:'¡Tu nuevo Eco ya pelea contigo! Actúa solo al final de cada turno.'
};
const CREDITOS=[
 ['t','UMBRAL'],['s','Cada monstruo fue alguien.'],['g',''],
 ['h','Historia, diseño y cartas'],['p','Hecho a mano para este juego'],
 ['h','Pixel art'],['p','Personajes y criaturas generados con IA (Google Flow) y convertidos a pixel art con herramientas propias.'],['p','Interfaz, iconos, cartas y efectos dibujados con código.'],
 ['h','Música y sonido'],['p','Compuestos y sintetizados en tiempo real con código, nota a nota.'],
 ['h','Programación'],['p','JavaScript sin librerías: se juega en cualquier navegador.'],
 ['h','Ayuda'],['p','Creado con ayuda de IA (Claude, de Anthropic).'],
 ['h','Tipografías'],['p','Silkscreen (Jason Kottke) e IBM Plex Mono (IBM), con licencia SIL Open Font.'],
 ['h','Paleta'],['p','Inspirada en Resurrect 64, de Kerrie Lake.'],
 ['g',''],['h','Reparto'],['p','Mecha · Ofelia Marín · Dorian y Lía Vasco · Nico · Tomás · Alba'],['p','Sir Aurelio · Remedios, la Cartógrafa · Tito · y alguien sin nombre'],
 ['g',''],['s','Gracias por jugar.']
];
