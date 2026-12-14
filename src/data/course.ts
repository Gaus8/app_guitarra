export type Demo = "anatomy" | "strings" | "tuner" | "pulse" | "ear" | "strum" | "staff"
  | { chords: string[] } | { string: number; frets: number[] };

export interface ClassData {
  id: string;
  title: string;
  minutes: number;
  goal: string;
  concept: string;
  demo: Demo;
  steps: [string, string, string];
  question: [prompt: string, correct: string, other: string, other: string, explanation: string];
  resource: [label: string, path: string];
}

interface Unit {
  title: string;
  classes: ClassData[];
}

const board = ["Explorar el diapasón", "/diapason"] as const;
const pulse = ["Usar el metrónomo", "/practica/metronomo"] as const;
const shapes = (...chords: string[]) => ({ chords });
const line = (string: number, ...frets: number[]) => ({ string, frets });
const theory = (chapter: string): ClassData["resource"] => ["Ampliar la teoría", "/teoria/" + chapter];

export const units: Unit[] = [
  {
    title: "Primeros pasos",
    classes: [
      {
        id: "guitarra", title: "Conoce tu guitarra", minutes: 8,
        goal: "Descubre las partes de tu guitarra y aprende para qué sirve cada una.",
        concept: "Al pulsar una cuerda la haces vibrar. En una guitarra acústica o clásica, el cuerpo hueco amplifica el sonido. En una eléctrica, las pastillas convierten la vibración en una señal que puedes amplificar. Para empezar solo necesitas tu guitarra y una silla estable.",
        demo: "anatomy",
        steps: [
          "Busca el puente en el cuerpo. Sigue una cuerda con la vista hasta la clavija que le corresponde, sin girarla todavía.",
          "Localiza la cejuela y cuenta las primeras tres barras metálicas del mástil. Entre ellas pondrás los dedos.",
          "Pulsa la cuerda más gruesa sobre la boca o las pastillas. Apágala con la palma. Repite hasta poder señalar las partes sin mirar la guía.",
        ],
        question: ["¿Qué pieza giras para afinar una cuerda?", "La clavija", "El puente", "El traste", "Cada clavija enrolla una cuerda y regula su tensión. El puente sujeta el otro extremo."],
        resource: theory("cuerdas"),
      },
      {
        id: "postura", title: "Postura y posición de las manos", minutes: 10,
        goal: "Sostén la guitarra con estabilidad y deja las dos manos libres para tocar.",
        concept: "Si tocas como diestro, la mano izquierda pisa las cuerdas y la derecha las pulsa. Si usas una guitarra para zurdos, invierte los lados. La mano que pisa lleva el pulgar detrás del mástil. Numeramos los otros dedos del 1 al 4, desde el índice hasta el meñique.",
        demo: "strings",
        steps: [
          "Siéntate con los pies apoyados. Descansa la curva del cuerpo sobre un muslo y orienta el mástil ligeramente hacia arriba.",
          "Apoya el antebrazo que pulsa en el borde del cuerpo. Comprueba que la guitarra se sostiene aunque aflojes la mano del mástil.",
          "Relaja los hombros. Pulsa con el pulgar las tres cuerdas gruesas, una por una, sin encorvarte para mirar. Repite tres veces.",
        ],
        question: ["¿Qué dedo es el número 1 en la mano del mástil?", "Índice", "Pulgar", "Meñique", "El índice es 1, el medio 2, el anular 3 y el meñique 4."],
        resource: theory("leer"),
      },
      {
        id: "aire", title: "Las seis cuerdas al aire", minutes: 10,
        goal: "Reconoce las cuerdas por número, nombre y sonido.",
        concept: "Tocar al aire significa pulsar sin pisar ningún traste. La cuerda más fina es la 1.ª y la más gruesa es la 6.ª. De gruesa a fina suenan Mi, La, Re, Sol, Si y Mi. Las letras E, A, D, G, B y E representan esas mismas notas en cifrado americano. Grave significa bajo de altura y agudo significa alto, aunque toques suave.",
        demo: "strings",
        steps: [
          "Escucha los dos Mi. Canta primero el sonido grave y después el agudo, en una altura cómoda.",
          "Recorre de la 6.ª a la 1.ª diciendo los seis nombres. Silencia la cuerda anterior antes de tocar la siguiente.",
          "Sin mirar la lista, encuentra la 5.ª, la 2.ª y la 4.ª. Comprueba que elegiste La, Si y Re.",
        ],
        question: ["¿Cuál es la cuerda de Sol al aire?", "La 3.ª", "La 4.ª", "La 2.ª", "Desde la más fina cuentas Mi, Si y Sol. La cuarta ya es Re."],
        resource: [...board],
      },
      {
        id: "afinacion", title: "Afina tu guitarra", minutes: 12,
        goal: "Compara cada cuerda con una referencia y afina las seis de forma ordenada.",
        concept: "Afinar consiste en igualar la altura de cada cuerda con su nota de referencia. Elige la cuerda que vas a afinar y escucha su ejemplo. Si usas el micrófono, evita que suenen otras cuerdas. Un valor negativo indica que suena grave respecto al objetivo y uno positivo que suena aguda. Cien cents equivalen a un semitono.",
        demo: "tuner",
        steps: [
          "Empieza por el Mi grave. Sigue la cuerda hasta su clavija y compara el sonido al aire con la referencia.",
          "Si está un poco baja, aumenta la tensión muy despacio. Si está alta, aflójala. Vuelve a pulsar después de cada ajuste. Si la diferencia es grande o hay mucha resistencia, detente y verifica la cuerda y la clavija.",
          "Repite en La, Re, Sol, Si y Mi agudo. Recorre las seis otra vez y comprueba que se mantienen cerca del centro.",
        ],
        question: ["La cuerda suena ligeramente más aguda que su referencia. ¿Qué haces?", "Aflojar un poco", "Tensar un poco", "Pulsar más fuerte", "Al reducir la tensión baja la altura. El volumen del golpe no sirve para afinar."],
        resource: theory("afinar"),
      },
      {
        id: "primera-nota", title: "Tu primera nota limpia", minutes: 12,
        goal: "Alterna tres notas en la cuerda más fina sin zumbidos.",
        concept: "Llamamos traste tanto a la barra metálica como al espacio en que pisas. El primer espacio empieza en la cejuela. Pisa con la yema cerca de la barra que queda hacia el cuerpo, sin poner el dedo encima. El 0 indica cuerda al aire.",
        demo: line(1, 0, 1, 3, 1, 0),
        steps: [
          "Toca la 1.ª al aire. Pisa el primer espacio con el índice y vuelve a pulsar. Pasaste de Mi a Fa.",
          "Prueba el traste 3 con el anular para obtener Sol. Si zumba, acerca el dedo a la barra. Si se apaga, curva los dedos para liberar las demás cuerdas.",
          "Imita la secuencia Mi, Fa, Sol, Fa, Mi tres veces. Deja que cada sonido dure lo mismo.",
        ],
        question: ["¿Dónde colocas la yema para que la nota suene clara?", "Justo antes de la barra", "Sobre la barra", "Sobre la cejuela", "Cerca de la barra hacia el cuerpo necesitas menos presión para que la cuerda haga contacto."],
        resource: [...board],
      },
    ],
  },
  {
    title: "Ritmo y primeros acordes",
    classes: [
      {
        id: "pulso", title: "Sigue el pulso", minutes: 10,
        goal: "Mantén cuatro pulsos regulares con ayuda del metrónomo.",
        concept: "El pulso es el paso regular de la música. Un metrónomo lo marca con clics. A 60 pulsos por minuto (BPM) hay un clic cada segundo. Un compás agrupa pulsos. En 4/4 contamos cuatro y resaltamos un poco el primero.",
        demo: "pulse",
        steps: ["Elige 60 BPM y 4 pulsos. Cuenta en voz alta «uno, dos, tres, cuatro» durante cuatro compases.", "Apoya suavemente los dedos sobre las cuerdas para apagarlas. Pasa el índice hacia el suelo una vez por clic. Ese movimiento es un rasgueo.", "Toca ocho compases sin acelerar. Si te pierdes, escucha y vuelve a entrar en el siguiente uno."],
        question: ["¿Cuánto dura un pulso a 60 BPM?", "Un segundo", "Cuatro segundos", "Medio segundo", "Repartir 60 pulsos en los 60 segundos de un minuto da un pulso por segundo."],
        resource: theory("ritmo"),
      },
      {
        id: "mi-menor", title: "Lee un diagrama y toca Mi menor", minutes: 15,
        goal: "Aprende a leer los símbolos de un acorde y haz sonar Mi menor (Em).",
        concept: "Un acorde combina varias notas. En el dibujo, las líneas verticales son las cuerdas, con la gruesa a la izquierda. Cada espacio horizontal es un traste. El punto dice dónde pisar y el número interior indica el dedo. Un círculo pide cuerda al aire y una cruz pide omitirla. La letra E significa Mi y la m significa menor.",
        demo: shapes("Em"),
        steps: ["Coloca el medio (2) en la 5.ª cuerda, traste 2. Coloca el anular (3) en la 4.ª, también en el 2.", "Pulsa las seis de una en una. Si la tercera queda muda, curva el anular. Después rasguea desde la más gruesa.", "Retira la mano y vuelve a formar Em cinco veces. Busca tres intentos seguidos con las seis cuerdas claras."],
        question: ["¿Qué indica el 3 dentro de un punto?", "Usar el anular", "Tocar tres veces", "Pisar el traste 3 siempre", "El número indica el dedo. La posición del punto muestra el traste."],
        resource: ["Ver posiciones de Em", "/acordes?r=4&q=min"],
      },
      {
        id: "la-menor", title: "De Mi menor a La menor", minutes: 15,
        goal: "Cambia entre Em y Am sin detener el pulso.",
        concept: "La menor se escribe Am. Mueve el medio y el anular de Em una cuerda hacia el suelo, manteniendo el traste 2. Añade el índice en el primer traste de la 2.ª cuerda. La cruz sobre la 6.ª te recuerda que el rasgueo empieza en la 5.ª.",
        demo: shapes("Em", "Am"),
        steps: ["Forma Am y prueba desde la 5.ª. Comprueba que el índice deja sonar la primera al aire.", "Mueve juntos medio y anular entre ambos dibujos. Haz diez cambios lentos sin rasguear.", "Cuenta hasta cuatro por acorde y rasguea solo en el uno. Repite cuatro vueltas sin parar de contar."],
        question: ["¿En qué cuerda empieza el rasgueo de este Am?", "5.ª", "6.ª", "3.ª", "La quinta al aire aporta el La grave. La sexta lleva una cruz."],
        resource: [...pulse],
      },
      {
        id: "duraciones", title: "Negras, blancas y silencios", minutes: 12,
        goal: "Controla cuánto dura cada sonido y aprende a cortar un acorde a tiempo.",
        concept: "En 4/4, una negra dura un pulso, una blanca dura dos y una redonda ocupa los cuatro. Un silencio conserva la duración aunque no suene nada. Para cortar el sonido, apoya suavemente la mano que rasguea sobre las cuerdas.",
        demo: "pulse",
        steps: ["A 60 BPM, rasguea Em en el uno y deja sonar hasta el siguiente compás. Acabas de tocar una redonda.", "Haz dos blancas atacando en uno y tres. Luego cuatro negras, una en cada clic.", "Alterna Em y Am por compás. Toca en uno y dos, apaga en tres y usa cuatro para preparar el cambio. Repite ocho compases."],
        question: ["¿Cuántas negras duran lo mismo que una blanca?", "Dos", "Una", "Cuatro", "Una blanca ocupa dos pulsos de negra. Dos blancas llenan el 4/4."],
        resource: theory("ritmo"),
      },
      {
        id: "duo", title: "Estudio de dos acordes", minutes: 15,
        goal: "Toca tu primera pieza corta con entrada, repetición y final.",
        concept: "Una progresión es una serie de acordes. Cada espacio entre barras representa aquí un compás de cuatro pulsos. La pieza tiene dos frases iguales de cuatro compases. La última vez deja sonar el Mi menor final.",
        demo: shapes("Em", "Am"),
        steps: ["Lee en voz alta la frase | Em | Am | Am | Em |. Cuenta cuatro por cada símbolo, incluso donde se repite Am.", "A 55 BPM, cuenta cuatro clics de entrada. Toca una vez en cada uno y repite toda la frase.", "Repite con golpes en uno y tres durante los ocho compases. Termina con una redonda y apaga justo al acabar."],
        question: ["¿Cuántos pulsos dura una frase de cuatro compases de 4/4?", "16", "8", "12", "Cada compás contiene cuatro pulsos y la frase tiene cuatro compases."],
        resource: [...pulse],
      },
    ],
  },
  {
    title: "Acordes abiertos y canciones",
    classes: [
      {
        id: "mayores", title: "Mi, La y Re mayores", minutes: 18,
        goal: "Aprende tres acordes abiertos y elige la cuerda donde empezar.",
        concept: "Un acorde abierto aprovecha cuerdas al aire. Una letra sola, como E, indica un acorde mayor. Si a Em le añades el índice en la 3.ª cuerda, traste 1, obtienes Mi mayor. Escucha cómo cambia con un solo dedo.",
        demo: shapes("Em", "E", "A", "D"),
        steps: ["Alterna Mi menor y Mi mayor cuatro veces dejando quietos el medio y el anular.", "Para La mayor (A) acomoda tres dedos en el segundo traste de las cuerdas 4, 3 y 2. Empieza en la 5.ª.", "En Re mayor (D), forma el triángulo del dibujo y empieza en la 4.ª. Repite | A | D | E | A | cuatro veces."],
        question: ["¿Cuántas cuerdas suenan en esta posición de Re mayor?", "Cuatro", "Cinco", "Seis", "Las cruces de la quinta y la sexta dejan libres las cuatro más finas."],
        resource: ["Practicar Three Little Birds", "/canciones/three-birds"],
      },
      {
        id: "do-sol", title: "Do y Sol mayores", minutes: 18,
        goal: "Enlaza Do (C) y Sol (G) con los acordes que ya conoces.",
        concept: "Para pasar de Am a C conserva índice y medio. Mueve solo el anular a la 5.ª cuerda, traste 3. Un dedo que se queda apoyado durante el cambio sirve de guía. En Sol necesitarás abrir la mano para alcanzar las dos cuerdas exteriores.",
        demo: shapes("Am", "C", "G", "D"),
        steps: ["Alterna Am y C cinco veces, rasgueando desde la quinta en ambos.", "En G, coloca medio y meñique en los extremos del traste 3 e índice en la quinta, traste 2. Escucha las seis.", "Toca | C | G | D | G | lentamente. Aísla el cambio más difícil y repítelo seis veces antes de volver."],
        question: ["Al pasar de este Am a C, ¿qué dedo mueves?", "Anular", "Índice", "Medio", "El anular viaja desde la tercera cuerda hasta la quinta. Los otros dos dedos mantienen su posición."],
        resource: ["Consultar Do mayor", "/acordes?r=0&q=maj"],
      },
      {
        id: "corcheas", title: "Rasgueos abajo y arriba", minutes: 15,
        goal: "Divide cada pulso en dos y toca un patrón de acompañamiento.",
        concept: "Dos corcheas duran una negra. Cuenta «1 y 2 y 3 y 4 y». La mano baja en los números y sube en cada «y». D significa abajo y U arriba. Cuando omites un golpe, sigue moviendo la mano en el aire para conservar el pulso.",
        demo: "strum",
        steps: ["Selecciona Corcheas seguidas a 60 BPM. Imita las flechas con las cuerdas apagadas.", "Elige D D U U D U. Golpea en 1, 2, y de 2, y de 3, 4, y de 4. Pasa de largo en los otros dos movimientos.", "Practica cuatro compases en G y luego alterna G y D. Mantén la mano suelta en las subidas."],
        question: ["¿Cuántas corcheas llenan un compás de 4/4?", "Ocho", "Cuatro", "Seis", "Cada uno de los cuatro pulsos se divide en dos mitades iguales."],
        resource: theory("ritmo"),
      },
      {
        id: "compases", title: "El vals y el compás de 6/8", minutes: 15,
        goal: "Distingue tres pulsos de dos grupos de tres subdivisiones.",
        concept: "En 3/4 cuentas tres negras con énfasis en la primera. En 6/8 caben seis corcheas que suelen sentirse en dos grupos, UNO dos tres CUATRO cinco seis. En el metrónomo de seis clics cada clic representa aquí una corchea.",
        demo: "pulse",
        steps: ["Marca 3 a 72 BPM. Toca el bajo de Am en uno y roza las cuerdas finas en dos y tres.", "Cambia a 6 a 120 BPM. Da una palmada en uno y otra más suave en cuatro. Cuenta las seis subdivisiones.", "Alterna Am y C cada seis clics. Repite cuatro veces y explica en voz alta dónde están los dos apoyos."],
        question: ["¿Qué dos posiciones destacan normalmente en 6/8?", "1 y 4", "1 y 3", "2 y 6", "Cada grupo de tres empieza con un apoyo, en la primera y la cuarta corchea."],
        resource: theory("ritmo"),
      },
      {
        id: "zombie", title: "Tu primera canción con cuatro acordes", minutes: 20,
        goal: "Acompaña la versión de estudio de Zombie sin detener los cambios.",
        concept: "La rueda de esta versión es | Em | C | G | D |. Cada acorde ocupa cuatro tiempos. El reproductor marca las entradas. Tú vas a rellenar cada compás con golpes regulares. Escucha por adelantado el cambio de Re a Mi menor que cierra el ciclo.",
        demo: shapes("Em", "C", "G", "D"),
        steps: ["Prepara cada dibujo sin tempo y toca por separado las parejas C–G y D–Em.", "Abre la canción, baja a 55 BPM y activa Repetir. Haz un rasgueo por compás durante dos vueltas.", "Completa tres vueltas con cuatro negras por acorde. Si pierdes un cambio, entra de nuevo en el uno siguiente."],
        question: ["Después de D, ¿qué acorde reinicia esta rueda?", "Em", "G", "C", "La secuencia vuelve a su primer acorde al terminar los cuatro tiempos de Re."],
        resource: ["Tocar Zombie", "/canciones/zombie"],
      },
    ],
  },
  {
    title: "Lectura y oído musical",
    classes: [
      {
        id: "notas", title: "Las doce notas del mástil", minutes: 14,
        goal: "Localiza notas contando tonos y semitonos sobre una cuerda.",
        concept: "Las notas naturales son Do Re Mi Fa Sol La Si (C D E F G A B). Un traste sube un semitono y dos suman un tono. Entre Mi y Fa y entre Si y Do solo hay un semitono. El sostenido (♯) sube uno y el bemol (♭) baja uno. Do♯ y Re♭ comparten traste.",
        demo: line(2, 0, 1, 3, 5, 6, 8, 10, 12),
        steps: ["En la segunda cuerda toca Si al aire, Do en 1 y Re en 3. Prueba 2 y nómbralo Do♯ y Re♭.", "Sube por la guía diciendo Si, Do, Re, Mi, Fa, Sol, La, Si. El último Si está una octava más agudo.", "Busca los dos saltos de un solo traste en la secuencia y vuelve en sentido inverso."],
        question: ["¿Cuántos trastes subes desde Mi hasta Fa?", "Uno", "Dos", "Tres", "Mi y Fa son notas naturales consecutivas separadas por un semitono."],
        resource: [...board],
      },
      {
        id: "tab", title: "Lee tu primera tablatura", minutes: 15,
        goal: "Convierte números en una pequeña melodía.",
        concept: "En tablatura hay seis líneas, con la cuerda fina arriba. Lee de izquierda a derecha. Los números son trastes, el 0 es al aire y los números alineados verticalmente suenan juntos. En este ejercicio cada número dura un pulso.",
        demo: line(1, 0, 0, 1, 3, 3, 1, 0, 0),
        steps: ["Localiza la línea de arriba. Di en voz alta los ocho números mientras escuchas la guía.", "Usa índice para 1 y anular para 3. Toca cuatro notas por compás a 60 BPM.", "Toca la frase de memoria. Luego abre el riff sugerido y lee solo sus primeras cuatro entradas lentamente."],
        question: ["¿Qué significa un 3 en la línea superior?", "1.ª cuerda, traste 3", "3.ª cuerda al aire", "6.ª cuerda, traste 3", "La línea elige la cuerda y el número el traste. La tablatura coloca la más fina arriba."],
        resource: ["Leer Smoke on the Water", "/riffs/smoke"],
      },
      {
        id: "partitura", title: "Primeros pasos en el pentagrama", minutes: 15,
        goal: "Lee cinco notas en clave de sol y encuéntralas en dos cuerdas.",
        concept: "El pentagrama tiene cinco líneas. En clave de sol, de abajo arriba, las líneas son Mi Sol Si Re Fa y los espacios Fa La Do Mi. La guitarra suele sonar una octava por debajo de la escritura. Aquí el Si de la línea central es tu segunda cuerda al aire.",
        demo: "staff",
        steps: ["Señala la línea central. Sube alternando espacio y línea mientras dices Si, Do, Re, Mi, Fa.", "Toca Si, Do y Re en la segunda cuerda (0, 1, 3). Pasa a la primera para Mi y Fa (0, 1).", "Oculta los nombres y lee la serie en ambos sentidos a un pulso por nota."],
        question: ["¿Qué nota ocupa el espacio justo encima de la línea de Si?", "Do", "Re", "La", "El paso siguiente al Si es Do. El Re queda en la línea siguiente."],
        resource: [...board],
      },
      {
        id: "intervalos", title: "Mide la distancia entre sonidos", minutes: 15,
        goal: "Reconoce una tercera menor, una tercera mayor y una quinta justa.",
        concept: "Un intervalo mide la separación entre dos notas. Desde Do a Mi contamos tres nombres (Do, Re, Mi). Es una tercera mayor porque hay cuatro semitonos. Hasta Mi♭ hay tres, una tercera menor. Hasta Sol hay siete, una quinta justa. Doce semitonos forman una octava.",
        demo: line(5, 3, 6, 3, 7, 3, 10),
        steps: ["Parte de Do en la quinta, traste 3. Escucha los tres pares de notas y canta cada llegada.", "Toca Do–Mi♭, Do–Mi y Do–Sol. Desplaza la mano entera para los saltos grandes.", "Empieza ahora en Re, traste 5. Busca las mismas distancias y comprueba los trastes 8, 9 y 12."],
        question: ["¿Cuántos semitonos tiene la tercera menor?", "Tres", "Cuatro", "Siete", "La tercera menor es un semitono más estrecha que la mayor."],
        resource: theory("intervalos"),
      },
      {
        id: "oido", title: "Entrena el oído", minutes: 12,
        goal: "Identifica un intervalo sin mirar el diapasón.",
        concept: "Escucha dos notas y canta la segunda después de oír la primera. Elige entre los tres saltos que acabas de aprender. La quinta abre más distancia que las dos terceras. Alternar los dos tipos de tercera ayuda a escuchar ese único semitono.",
        demo: "ear",
        steps: ["Reproduce un par varias veces antes de responder. Trata de cantarlo con «la».", "Haz cinco intentos. Si dudas, compara en la guitarra los trastes 3 y 4 desde una cuerda al aire.", "Busca cuatro aciertos en una ronda de cinco. Si cuesta, repite mañana y usa la guía de intervalos para comparar."],
        question: ["¿Cuál es el salto más amplio de esta ronda?", "Quinta justa", "Tercera menor", "Tercera mayor", "La quinta abarca siete semitonos. Las terceras abarcan tres o cuatro."],
        resource: theory("intervalos"),
      },
    ],
  },
  {
    title: "Escalas y armonía",
    classes: [
      {
        id: "mayor", title: "Construye la escala mayor", minutes: 15,
        goal: "Forma una escala mayor desde cualquier nota con el mismo patrón.",
        concept: "Una escala ordena notas alrededor de una principal, la tónica. La mayor avanza en tonos y semitonos con la fórmula T T S T T T S. Numeramos sus posiciones o grados del 1 al 7. La octava repite la tónica.",
        demo: line(5, 3, 5, 7, 8, 10, 12, 14, 15),
        steps: ["Toca Do, Re, Mi, Fa, Sol, La, Si, Do desplazando la mano. Si el cuerpo estorba, escucha los dos últimos sonidos en pantalla.", "Canta los grados al bajar. Comprueba dónde se dan los pasos 3–4 y 7–8.", "Empieza en la quinta al aire. Aplica el patrón y comprueba los trastes 0, 2, 4, 5, 7, 9, 11 y 12 para La mayor."],
        question: ["¿Dónde están los semitonos de la escala mayor?", "3–4 y 7–8", "1–2 y 5–6", "2–3 y 6–7", "En Do mayor esos pasos son Mi–Fa y Si–Do."],
        resource: ["Ver Do mayor", "/escalas?r=0&s=major"],
      },
      {
        id: "triadas", title: "Construye tus propios acordes", minutes: 15,
        goal: "Distingue las tríadas mayores, menores y disminuidas.",
        concept: "Una tríada toma una nota de partida (fundamental), su tercera y su quinta. Do mayor es Do, Mi, Sol. Si bajas la tercera un semitono, obtienes Do menor. Si bajas además la quinta, queda Do disminuido. Repetir cualquiera de esas notas en otra octava conserva el acorde.",
        demo: shapes("D", "Dm"),
        steps: ["Compara Re mayor y Re menor. Escucha por separado la primera cuerda en traste 2 (Fa♯) y 1 (Fa).", "En Formación elige Do y alterna mayor, menor y disminuido. Di qué nota se mueve en cada cambio.", "Construye La menor tomando La, Do y Mi. Verifica en el diagrama de Am qué notas se repiten."],
        question: ["¿Qué cambia de Re mayor a Re menor?", "La tercera baja un semitono", "La quinta sube un tono", "Cambia la fundamental", "Fa♯ baja a Fa mientras Re y La se mantienen."],
        resource: ["Construir acordes", "/formacion"],
      },
      {
        id: "grados", title: "Acordes de una tonalidad", minutes: 18,
        goal: "Lee progresiones en números romanos y cambia su tonalidad.",
        concept: "Al tomar notas alternas de Do mayor desde cada grado salen C, Dm, Em, F, G, Am y B disminuido. Escribimos I, ii, iii, IV, V, vi, vii°. Las mayúsculas indican mayor y las minúsculas menor. I da reposo, IV suele preparar y V crea tensión hacia I.",
        demo: shapes("G", "D", "Em", "C"),
        steps: ["En Do mayor escribe I–V–vi–IV y comprueba C–G–Am–F.", "Busca la misma secuencia en Sol mayor. Toca G–D–Em–C, cuatro pulsos por acorde.", "Cierra con D seguido de G. Escucha la llegada y vuelve a tocar sin mirar los nombres."],
        question: ["¿Cuál es el vi de Do mayor?", "Am", "Em", "G", "El sexto grado de Do es La y su tríada dentro de la escala es menor."],
        resource: theory("tonalidad"),
      },
      {
        id: "relativa", title: "Menor natural y círculo de quintas", minutes: 18,
        goal: "Encuentra tonalidades relativas y escucha cómo cambia el centro musical.",
        concept: "La menor natural comparte las notas de Do mayor, pero trata La como centro. La relativa menor nace en el sexto grado de la mayor. En el círculo, cada paso horario sube una quinta y cambia una alteración de la armadura, el conjunto de sostenidos o bemoles de la tonalidad.",
        demo: shapes("C", "G", "Am", "Em"),
        steps: ["Alterna G–C y termina en Do. Después alterna Em–Am y termina en La. Canta la nota de reposo.", "Abre el círculo y elige Do, luego Sol. Comprueba que aparece Fa♯ en Sol.", "Busca la relativa de Sol en el anillo interior. Toca su acorde, Em, y resuelve en él desde G."],
        question: ["¿Qué tonalidad menor comparte las notas de Do mayor?", "La menor natural", "Do menor natural", "Mi menor natural", "La es el sexto grado de Do y ambas escalas usan las siete notas naturales."],
        resource: theory("circulo"),
      },
      {
        id: "septimas", title: "Séptimas y resolución", minutes: 15,
        goal: "Escucha la diferencia entre un acorde mayor, uno con séptima mayor y uno dominante.",
        concept: "Añadir una cuarta nota a la tríada permite formar acordes de séptima. Cmaj7 suma Si a Do mayor. G7 suma Fa a Sol mayor. En G7 las notas Si y Fa tienden hacia Do y Mi. Esa llegada de V7 a I es una cadencia, un cierre musical.",
        demo: shapes("C", "Cmaj7", "G7", "E7", "Am"),
        steps: ["Toca C y deja la segunda al aire para escuchar Cmaj7. Alterna cuatro veces.", "Toca G7 y C. Sigue con el oído el Fa de la primera cuerda que baja a Mi.", "Prueba E7–Am. El Sol♯ de E7 lleva a La. Esa séptima elevada de La menor aparece en la escala menor armónica."],
        question: ["¿Qué acorde es V7 en Do mayor?", "G7", "Cmaj7", "Am", "El quinto grado es Sol. Su séptima dentro de la escala de Do es Fa."],
        resource: theory("acordes"),
      },
    ],
  },
  {
    title: "Técnica y acompañamiento",
    classes: [
      {
        id: "fa", title: "Fa y la cejilla", minutes: 18,
        goal: "Toca Fa con una cejilla corta y prepara la posición completa.",
        concept: "Una cejilla pisa varias cuerdas con un dedo. En Fa corto, el índice cubre las dos más finas del primer traste. Si dejas la primera al aire suena Fmaj7, una variante que añade Mi. Ensaya en tandas cortas y descansa la mano entre intentos.",
        demo: shapes("Fmaj7", "F", "C"),
        steps: ["Forma Fmaj7 y prueba las cuatro finas. Inclina un poco el índice para cubrir también la primera y obtener F.", "Alterna C y F cuatro veces con un golpe por compás. Comprueba las dos cuerdas finas por separado.", "Busca la forma completa de Fa en el diccionario. Prueba índice en el traste 1 y forma de Mi mayor con los otros dedos. Si cuesta, sigue con el Fa corto."],
        question: ["¿Qué hace el índice en el Fa corto?", "Pisa dos cuerdas en el traste 1", "Apaga todas las cuerdas", "Pisa la sexta en el traste 3", "La primera y segunda comparten traste. El resto de la mano completa la tríada."],
        resource: ["Ver posiciones de Fa", "/acordes?r=5&q=maj"],
      },
      {
        id: "arpegio", title: "Arpegios con los dedos", minutes: 15,
        goal: "Acompaña un cambio de acordes tocando cuerda por cuerda.",
        concept: "En un arpegio separas en el tiempo las notas del acorde. Para la mano que pulsa usamos p (pulgar), i (índice), m (medio), a (anular). El pulgar busca el bajo y los otros tres dedos se reparten las cuerdas 3, 2 y 1.",
        demo: shapes("Am", "C", "G", "Em"),
        steps: ["En Am, pulsa 5, 3, 2, 1 con p, i, m, a. Deja sonar cada nota mientras entra la siguiente.", "Repite en C. Para G y Em mueve solo el pulgar a la 6.ª cuerda.", "Alterna los cuatro acordes. Toca dos grupos por compás contando «1 y 2 y 3 y 4 y» a 50 BPM."],
        question: ["¿Qué dedo toca el bajo en este patrón?", "Pulgar", "Anular", "Índice", "El pulgar cambia de cuerda según el acorde. Índice, medio y anular mantienen las tres finas."],
        resource: [...pulse],
      },
      {
        id: "pua", title: "Púa alternada y coordinación", minutes: 12,
        goal: "Sincroniza un movimiento de púa con cada dedo de la otra mano.",
        concept: "Sujeta la púa entre pulgar e índice dejando asomar solo la punta. Alterna un ataque abajo y uno arriba con movimientos pequeños. Si tocas sin púa, alterna índice y medio. El ejercicio cromático recorre semitonos seguidos.",
        demo: line(1, 5, 6, 7, 8, 8, 7, 6, 5),
        steps: ["Asigna los dedos 1, 2, 3 y 4 a los trastes 5, 6, 7 y 8. Sube y baja despacio.", "Repite el movimiento en la segunda y tercera cuerdas, manteniendo la alternancia.", "Abre el ejercicio cromático a velocidad reducida. Sube la velocidad solo después de tres pasadas limpias."],
        question: ["Si el primer ataque baja, ¿cómo va el cuarto?", "Arriba", "Abajo", "Se omite", "Los cuatro ataques alternan abajo, arriba, abajo y arriba."],
        resource: ["Practicar el cromático", "/riffs/cromatico"],
      },
      {
        id: "quintas", title: "Acordes de quinta y apagado", minutes: 15,
        goal: "Mueve una forma de rock y controla cuánto resuenan los graves.",
        concept: "Un acorde de quinta o power chord usa fundamental y quinta, a veces con la fundamental repetida una octava más arriba. Sin tercera no define mayor ni menor. Para apagar parcialmente el sonido (palm mute) apoya el canto de la mano que pulsa junto al puente.",
        demo: shapes("G5", "A5", "C5"),
        steps: ["Toca solo las cuerdas marcadas en G5. Apoya suavemente los dedos libres sobre las cuerdas que deben callar.", "Desplaza la forma de sexta cuerda dos trastes hacia el cuerpo, de Sol en 3 a La en 5.", "Alterna dos compases de sonido abierto y dos con la palma. Ajusta el contacto hasta oír una nota corta pero definida."],
        question: ["¿Por qué G5 no distingue mayor de menor?", "Falta la tercera", "Falta la quinta", "Se toca con púa", "Es la tercera la que diferencia las dos tríadas. Aquí solo hay fundamental y quinta."],
        resource: ["Practicar Iron Man", "/riffs/iron-man"],
      },
      {
        id: "transporte", title: "Transporta una canción con capo", minutes: 20,
        goal: "Toca una canción completa y adapta su altura a la voz.",
        concept: "Un capo es una pinza que hace de cejuela móvil. Cada traste que avanzas sube todas las cuerdas un semitono. Las formas se cuentan desde la pinza. Sin capo también puedes transportar, cambiando cada acorde por el mismo grado de otra tonalidad.",
        demo: shapes("C", "G", "Am", "F"),
        steps: ["Toca la estrofa y el estribillo de Let It Be con un rasgueo por compás y el Fa corto.", "Calcula cómo sonaría C–G–Am–F dos trastes arriba. Comprueba D–A–Bm–G. Si tienes capo, colócalo en 2 y toca los dibujos originales sin el audio de la canción.", "Quita el capo. Toca ambas secciones sin pausas, esta vez con negras, y termina en Do."],
        question: ["Con capo en 2, ¿qué suena al dibujar Do mayor?", "Re mayor", "Mi mayor", "Si mayor", "Dos semitonos sobre Do dan Re y el tipo de acorde se conserva."],
        resource: ["Tocar Let It Be", "/canciones/let-it-be"],
      },
    ],
  },
  {
    title: "Melodías, blues e improvisación",
    classes: [
      {
        id: "pentatonica", title: "La pentatónica menor", minutes: 18,
        goal: "Recorre las cinco notas de La menor pentatónica en una posición.",
        concept: "La pentatónica menor usa los grados 1, ♭3, 4, 5 y ♭7. En La son La, Do, Re, Mi y Sol. Una caja es una zona del diapasón donde puedes encontrar estas notas sin grandes desplazamientos. La primera caja de La empieza en el quinto traste.",
        demo: line(6, 5, 8, 10, 12, 15, 17),
        steps: ["Escucha la serie en una cuerda. Después abre la caja 1 y localiza La en la sexta, traste 5.", "En la caja, de gruesa a fina, toca 5–8, 5–7, 5–7, 5–7, 5–8 y 5–8. Usa el índice para los trastes 5.", "Baja en sentido inverso. Elige tres notas y crea una frase que acabe en La."],
        question: ["¿Qué nota pertenece a La menor pentatónica?", "Do", "Fa", "Si", "Las cinco notas son La, Do, Re, Mi y Sol. Se omiten Si y Fa de la menor natural."],
        resource: ["Abrir la caja 1", "/escalas?r=9&s=pentMin&box=1"],
      },
      {
        id: "ligados", title: "Ligados y deslizamientos", minutes: 15,
        goal: "Une dos alturas usando un solo ataque.",
        concept: "El ligado ascendente (hammer-on) hace sonar la segunda nota al caer un dedo. En el descendente (pull-off) retiras el dedo con un pequeño roce, dejando otra nota pisada. En un slide deslizas el mismo dedo. La guía reproduce las alturas que debes alcanzar.",
        demo: line(3, 5, 7, 5, 7, 9, 7),
        steps: ["Pulsa la tercera en 5 con el índice apoyado. Haz caer el anular en 7 sin volver a pulsar.", "Mantén el índice y retira el anular para que vuelva a sonar el 5. Busca un volumen parecido en ambas notas.", "Pulsa el 7 y desliza hasta el 9 y de vuelta. Repite cuatro veces sin perder el contacto."],
        question: ["¿Qué técnica mantiene el mismo dedo en movimiento?", "Slide", "Hammer-on", "Pull-off", "El slide cambia de traste conservando el contacto con la cuerda."],
        resource: theory("tecnica"),
      },
      {
        id: "bend", title: "Bend y vibrato", minutes: 12,
        goal: "Controla la afinación de una nota expresiva con el oído.",
        concept: "En un bend desplazas la cuerda lateralmente para subir la altura. En el vibrato varías ligeramente esa altura de forma regular. El sonido de referencia te da la meta. En cuerdas rígidas puedes practicar el salto con un slide corto.",
        demo: line(2, 8, 9, 8, 9),
        steps: ["Escucha la segunda en 8 y luego en 9. Canta la segunda altura.", "Vuelve al 8 con el anular, apoyado por medio e índice. Eleva suavemente la cuerda hasta igualar la nota de 9. Si cuesta, desliza.", "Sostén la nota en 8 y haz cuatro oscilaciones pequeñas, regresando al punto inicial cada vez."],
        question: ["¿Cuánto debe subir el bend para igualar el traste siguiente?", "Un semitono", "Un tono", "Una octava", "Dos trastes vecinos están separados por un semitono."],
        resource: theory("tecnica"),
      },
      {
        id: "blues", title: "Blues de doce compases", minutes: 20,
        goal: "Sigue la forma de blues en La y reconoce cuándo vuelve a empezar.",
        concept: "Aprende tres líneas de cuatro compases. La primera es A A A A, la segunda D D A A y la tercera E7 D A E7. Ese último dominante prepara el regreso a La. En el shuffle se alternan una subdivisión larga y otra corta.",
        demo: shapes("A", "D", "E7"),
        steps: ["Cuenta los doce compases y toca solo el primer tiempo de cada uno. Di el número de compás al cambiar.", "Abre la forma directa a 60 BPM y acompaña la primera vuelta. En la segunda observa el cambio rápido del compás 2.", "Toca la forma directa de memoria. Para cerrar, sustituye el último E7 por A y deja sonar."],
        question: ["En la forma directa, ¿cuándo llega el primer D?", "Compás 5", "Compás 2", "Compás 9", "Primero hay cuatro compases de La. La variante rápida anticipa el Re al segundo."],
        resource: ["Acompañar el blues", "/canciones/blues-12"],
      },
      {
        id: "improvisar", title: "Improvisa una conversación", minutes: 20,
        goal: "Crea preguntas y respuestas cortas sobre el blues.",
        concept: "Un motivo es una idea breve que puedes repetir o variar. Prueba La, Do y Re en la tercera cuerda. Añade Mi♭ como nota de paso hacia Mi. Esa quinta disminuida es la nota azul que amplía la pentatónica de La.",
        demo: line(3, 2, 5, 7, 8, 9, 7, 5, 2),
        steps: ["Toca La, Do, Re en los trastes 2, 5 y 7 durante un compás. Descansa otro compás.", "Contesta Re, Do, La con un ritmo diferente. Repite y añade el paso 7–8–9 en una respuesta.", "Pon el blues lento. Alterna dos compases de pregunta con dos de respuesta durante doce compases. Termina en La."],
        question: ["¿Qué nota añade la escala de blues a la pentatónica menor de La?", "Mi♭", "Si", "Fa♯", "Mi♭ queda a seis semitonos de La, entre Re y Mi."],
        resource: ["Improvisar sobre el blues", "/canciones/blues-12"],
      },
    ],
  },
  {
    title: "Del mástil a tu propia música",
    classes: [
      {
        id: "caged", title: "Conecta posiciones con CAGED", minutes: 20,
        goal: "Encuentra el mismo acorde en distintas regiones del mástil.",
        concept: "CAGED organiza el mástil a partir de las formas abiertas de Do, La, Sol, Mi y Re. Cuando mueves una forma, también debes mover las cuerdas al aire mediante una cejilla. El nombre del acorde lo determina la nueva fundamental.",
        demo: shapes("C", "A", "E"),
        steps: ["Toca C abierto y localiza Do en la quinta cuerda, traste 3.", "Desde ese Do usa la forma de A desplazada. De sexta a primera queda × 3 5 5 5 3. Prueba solo las cuerdas 4, 3 y 2 si lo prefieres.", "Busca Do en la sexta, traste 8. Prueba la forma de E en las tres finas (9, 8, 8) y compara los tres colores."],
        question: ["¿Qué acorde da la forma de A con la raíz de quinta cuerda en 3?", "Do mayor", "La mayor", "Sol mayor", "La quinta cuerda al aire es La y tres trastes más arriba está Do."],
        resource: theory("caged"),
      },
      {
        id: "inversiones", title: "Inversiones y bajos en movimiento", minutes: 18,
        goal: "Haz que el bajo conecte acordes con pasos cortos.",
        concept: "Una inversión coloca una nota distinta de la fundamental en el bajo del acorde. C/E se lee Do con bajo en Mi. Mantiene Do, Mi y Sol. En G/B el Si de la quinta cuerda sustituye al Sol grave como nota más baja.",
        demo: shapes("C", "G", "Am"),
        steps: ["Forma C y añade la sexta cuerda al aire. Escucha el Mi grave de C/E.", "Forma el G del dibujo y omite la sexta. Comprueba que la quinta en el traste 2 da Si.", "Toca C, G/B y Am. Primero escucha solo la quinta en 3, 2 y 0. Luego añade los acordes sobre Do, Si y La."],
        question: ["¿Qué nota se oye en el bajo de G/B?", "Si", "Sol", "Re", "La letra tras la barra indica el bajo. B corresponde a Si."],
        resource: [...board],
      },
      {
        id: "color", title: "Acordes suspendidos y modos", minutes: 18,
        goal: "Cambia el color de un acompañamiento y su melodía.",
        concept: "Dsus2 sustituye la tercera de Re por Mi y Dsus4 por Sol. En una melodía, un modo cambia las distancias respecto a la tónica. Re dórico usa las notas de Do mayor con Re como centro. Tiene Si natural donde Re menor natural tiene Si♭.",
        demo: shapes("D", "Dsus2", "Dsus4", "Dm"),
        steps: ["Toca D, Dsus2, D, Dsus4 y vuelve a D. Escucha cómo la primera cuerda crea y resuelve tensión.", "Toca Dm y deja resonar el bajo Re. Alterna la segunda cuerda al aire y la tercera en traste 3 para comparar Si y Si♭.", "En Re dórico busca Re, Fa, La y Si. Crea una frase con ellas y descansa en Re."],
        question: ["¿Qué nota distingue Re dórico de Re menor natural?", "Si natural", "Re", "Fa", "La sexta mayor del dórico es Si. En Re menor natural la sexta es Si♭."],
        resource: ["Ver Re dórico", "/escalas?r=2&s=dorian"],
      },
      {
        id: "componer", title: "Compón una pieza de dos secciones", minutes: 25,
        goal: "Escribe ocho compases que puedas tocar de memoria.",
        concept: "Una forma A–B combina dos secciones. Puedes conseguir contraste conservando la tonalidad y cambiando el orden de los acordes, la intensidad o el ritmo. Usa los acordes de Sol mayor de esta guía. Para una melodía elige primero notas de cada acorde en los tiempos fuertes.",
        demo: shapes("G", "Em", "C", "D"),
        steps: ["Escribe cuatro compases para A. Prueba G, Em, C, D con arpegio. Inventa otro orden si lo prefieres.", "Crea B con cuatro compases de rasgueo. Termina en D seguido de G para cerrar.", "Canta una frase sobre A y cambia su final en B. Anota los acordes, el patrón y el tempo para poder repetirla."],
        question: ["¿Qué cierre V–I puedes usar en Sol mayor?", "D–G", "G–D", "Em–C", "Re es el quinto grado y Sol el primero. Volver al primero da reposo."],
        resource: [...pulse],
      },
      {
        id: "final", title: "Proyecto final y plan de práctica", minutes: 30,
        goal: "Interpreta una canción y tu composición de principio a fin.",
        concept: "Elige una canción del repertorio y prepara tu pieza A–B. Decide el tempo más rápido al que puedes tocar con limpieza. Evalúa tres cosas al escucharte, que el pulso sea estable, que se entienda cada acorde y que el final sea claro.",
        demo: "pulse",
        steps: ["Afina y calienta cinco minutos. Ensaya solo los dos cambios más difíciles con cuatro repeticiones limpias de cada uno.", "Cuenta la entrada y toca la canción entera. Después interpreta tu composición dos veces. Puedes grabarte con tu teléfono para escuchar después.", "Comprueba pulso, limpieza y final. Anota un BPM cómodo y un objetivo para la semana. Repite el pasaje más difícil y vuelve a tocar la pieza completa."],
        question: ["Si un cambio interrumpe el pulso, ¿cómo lo preparas?", "Aíslo el cambio y bajo el tempo", "Acelero toda la pieza", "Omito el pulso anterior", "Repite el cambio despacio hasta que salga limpio. Después incorpóralo al compás anterior y al siguiente."],
        resource: ["Elegir una canción", "/canciones"],
      },
    ],
  },
];

export const course = units.flatMap((unit, moduleIndex) =>
  unit.classes.map((item, lessonIndex) => ({ ...item, moduleIndex, lessonIndex })),
);
export type CourseLesson = typeof course[number];
export const numberLabel = (index: number) => String(index + 1).padStart(2, "0");
