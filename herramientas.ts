/**
 * Archivo de contenidos de la «Caja de herramientas para el pensamiento crítico».
 *
 * Cómo editar este archivo con tu propia voz:
 * - Cada entrada en `HERRAMIENTAS` representa uno de los once objetos de la caja.
 * - Puedes cambiar `etiquetaCorta`, `nombre`, `paraQueSirve`, `preguntaGrabada` o el bloque
 *   `pruebala` sin tocar los componentes visuales.
 * - Si agregas `fraseIluminada` dentro de `pruebala`, esas palabras exactas se iluminarán
 *   cuando la persona pulse el botón de lectura.
 */

export type ContextoCaso =
  | 'Redes sociales'
  | 'Conversaciones'
  | 'Trabajo'
  | 'Escuela'
  | 'Uso de IA';

export type HerramientaId =
  | 'lentes'
  | 'regla'
  | 'lampara'
  | 'lupa'
  | 'espejo'
  | 'desarmador'
  | 'nivel'
  | 'carrete'
  | 'bisagra'
  | 'reloj'
  | 'brujula';

export interface ConfiguracionBrujula {
  norte: string;
  izquierda: string;
  derecha: string;
  ejeCentral: string;
  preguntaReverso: string;
  botonGirarFrente: string;
  botonGirarReverso: string;
}

export interface CasoPractica {
  contexto: ContextoCaso;
  caso: string;
  /** Fragmento exacto dentro de `caso` que se ilumina al pulsar el botón (opcional). */
  fraseIluminada?: string;
  textoBoton: string;
  posibleLectura: string;
  /** Si se incluye por separado, se muestra justo debajo de la lectura inicial. */
  queFaltaAveriguar?: string;
}

export interface Herramienta {
  id: HerramientaId;
  /** Etiqueta breve que aparece debajo del objeto en el compartimento de la caja. */
  etiquetaCorta: string;
  /** Nombre completo en la ficha. */
  nombre: string;
  /** Resumen de la función original de la herramienta. */
  funcion: string;
  /** 2 a 3 frases que conectan el gesto físico del objeto con la habilidad de pensamiento. */
  paraQueSirve: string;
  /** Una sola pregunta breve y memorable. */
  preguntaGrabada: string;
  /** Caso cotidiano de dos líneas y su lectura al pulsar el botón. */
  pruebala: CasoPractica;
  /** Configuración especial exclusiva de la brújula del juicio crítico. */
  especialBrujula?: ConfiguracionBrujula;
}

export const TEXTOS_GENERALES = {
  tituloProyecto: 'Caja de herramientas para el pensamiento crítico',
  subtituloCurso: 'Proyecto de filosofía e inteligencia artificial',
  inscripcionTapa: 'Elige una herramienta para descubrir qué pregunta te ayuda a hacer',
  pieCaja:
    'Pensada para estudiantes, personas trabajadoras y cualquier lector que quiera examinar lo que lee, escucha o comparte.',
  botonVolver: 'Volver a la caja',
  pistaPausa: 'Tómate unos segundos para pensarlo antes de abrir una lectura posible.',
  encabezadosFicha: {
    paraQueSirve: '¿Para qué sirve?',
    preguntaGrabada: 'La pregunta que lleva grabada',
    pruebala: 'Pruébala',
    porAveriguar: 'Qué quedaría por averiguar',
  },
} as const;

export const HERRAMIENTAS: Herramienta[] = [
  {
    id: 'lentes',
    etiquetaCorta: 'Lentes',
    nombre: 'Lentes para identificar falacias',
    funcion: 'Examinar si la razón que alguien ofrece realmente sostiene su conclusión.',
    paraQueSirve:
      'Examinar si la razón que alguien ofrece realmente sostiene su conclusión. Como unos lentes que ajustan el enfoque para no confundir una silueta borrosa con lo que de verdad está ahí, ayudan a mirar con nitidez si un argumento prueba lo que afirma o solo suena convincente.',
    preguntaGrabada: '¿Esta razón de verdad prueba lo que concluye, o solo desvía la atención?',
    pruebala: {
      contexto: 'Redes sociales',
      caso: '«Miles de comentarios dicen que esa técnica de estudio no sirve; si tanta gente coincide, seguro es una pérdida de tiempo».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'Aquí se confunde la popularidad de una opinión con una prueba: que muchas personas repitan lo mismo no demuestra que el método falle.',
      queFaltaAveriguar:
        'Faltaría revisar qué evidencia o estudios respaldan esa técnica, en qué materias se probó y en qué condiciones sí funciona.',
    },
  },
  {
    id: 'regla',
    etiquetaCorta: 'Regla',
    nombre: 'Regla para medir la distancia entre el dato y la conclusión',
    funcion: 'Identificar los pasos que damos entre lo que observamos y lo que afirmamos.',
    paraQueSirve:
      'Una regla mide con precisión qué tan lejos están dos puntos en lugar de calcularlo a ojo. Al analizar una afirmación, permite medir cuántos pasos faltan entre el dato concreto que observamos y la conclusión general que sacamos de él.',
    preguntaGrabada: '¿Qué distancia hay entre lo que observé y lo que estoy asegurando?',
    pruebala: {
      contexto: 'Trabajo',
      caso: '«Tres clientes cancelaron su cita esta semana tras recibir el nuevo aviso; queda claro que el mensaje alejó a toda nuestra clientela».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'El dato observado son tres cancelaciones en una semana, pero la conclusión salta de golpe a asegurar que se alejó a toda la clientela.',
      queFaltaAveriguar:
        'Habría que comparar esa cifra con semanas anteriores, saber cuántos avisos se enviaron en total y preguntar a esas tres personas el motivo real.',
    },
  },
  {
    id: 'lampara',
    etiquetaCorta: 'Lámpara',
    nombre: 'Lámpara para iluminar supuestos',
    funcion: 'Descubrir qué estamos dando por hecho.',
    paraQueSirve:
      'Una lámpara alumbra lo que estaba en la sombra aunque ya formaba parte de la habitación. Al leer o conversar, ayuda a iluminar las ideas que quien habla da por sentadas sin decirlas en voz alta.',
    preguntaGrabada: '¿Qué está dando por hecho quien habla?',
    pruebala: {
      contexto: 'Trabajo',
      caso: '«La reunión estaba abierta a todos, así que quienes faltaron lo hicieron por falta de interés».',
      fraseIluminada: 'abierta a todos',
      textoBoton: 'Encender la lámpara',
      posibleLectura:
        'La frase supone que recibir una invitación significa poder asistir. Antes de atribuir las ausencias al desinterés, podríamos averiguar el horario, los turnos y si las personas tenían permiso para acudir.',
    },
  },
  {
    id: 'lupa',
    etiquetaCorta: 'Lupa',
    nombre: 'Lupa para examinar los detalles',
    funcion: 'Encontrar la fecha, palabra, cifra o parte omitida que puede cambiar una interpretación.',
    paraQueSirve:
      'Acercar una lupa deja ver la letra chiquita o la marca que a simple vista pasa inadvertida. Frente a una noticia o respuesta automática, ayuda a buscar la fecha, el matiz o el dato omitido que cambia por completo la lectura.',
    preguntaGrabada: '¿Qué fecha, palabra clave o cifra falta en esta versión?',
    pruebala: {
      contexto: 'Uso de IA',
      caso: '«Le pedí a una IA el resumen de una regla laboral y aseguró con total seguridad que "todos los contratos incluyen ese bono"».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'La palabra "todos" borra excepciones decisivas; los asistentes de IA suelen generalizar normas complejas y omitir el país, el año o el tipo de contrato.',
      queFaltaAveriguar:
        'Quedaría por revisar el texto oficial vigente, las excepciones por modalidad de contratación y la fecha de la última reforma.',
    },
  },
  {
    id: 'espejo',
    etiquetaCorta: 'Espejo',
    nombre: 'Espejo de los sesgos propios',
    funcion: 'Preguntarnos cómo influye en nuestro juicio lo que ya creemos o deseamos creer.',
    paraQueSirve:
      'Un espejo no enfoca lo que pasa afuera, sino la postura desde la que estamos mirando. Sirve para notar si aceptamos una idea sin exigir pruebas solo porque confirma lo que ya pensamos o deseamos que sea cierto.',
    preguntaGrabada: '¿Me convence porque es sólido, o porque confirma lo que ya creo?',
    pruebala: {
      contexto: 'Redes sociales',
      caso: '«Veo una gráfica que confirma justo lo que yo sospechaba sobre un problema público y siento el impulso inmediato de compartirla».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'El gusto de confirmar nuestras sospechas suele bajar nuestra exigencia crítica; cuando un dato nos da la razón, tendemos a revisarlo menos.',
      queFaltaAveriguar:
        'Convendría verificar quién elaboró la gráfica, qué escala usa y si nos parecería igual de confiable si mostrara el resultado opuesto.',
    },
  },
  {
    id: 'desarmador',
    etiquetaCorta: 'Desarmador',
    nombre: 'Desarmador de argumentos',
    funcion: 'Separar una afirmación en conceptos, razones y conclusión para examinar cada pieza.',
    paraQueSirve:
      'Un desarmador afloja los tornillos de un aparato para revisar pieza por pieza en lugar de adivinar dónde falla. Con una postura compleja, permite separar qué significa cada concepto, qué razones ofrece y cuál es su conclusión.',
    preguntaGrabada: '¿Cuáles son las piezas de este argumento y cuál necesita revisión?',
    pruebala: {
      contexto: 'Escuela',
      caso: '«En clase dicen: "Usar IA para estudiar vuelve perezosa a la gente, porque si ahorra esfuerzo impide aprender de verdad"».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'Al separar la frase aparecen tres piezas: qué se entiende por "aprender de verdad", la razón ("ahorra esfuerzo") y la conclusión ("vuelve perezosa"). No todo ahorro de esfuerzo bloquea la comprensión.',
      queFaltaAveriguar:
        'Faltaría distinguir qué usos sustituyen el pensamiento propio y cuáles sirven como apoyo para practicar, comparar ejemplos o recibir retroalimentación.',
    },
  },
  {
    id: 'nivel',
    etiquetaCorta: 'Nivel',
    nombre: 'Nivel de la doble vara',
    funcion: 'Comprobar si aplicamos el mismo criterio cuando cambia la persona que realiza una acción.',
    paraQueSirve:
      'Un nivel de burbuja muestra al instante si una superficie está pareja o cargada hacia un lado. Al valorar conductas, ayuda a comprobar si nuestra medida se inclina según quién actuó: alguien cercano o alguien ajeno.',
    preguntaGrabada: '¿Juzgaría esto igual si cambiara la persona que lo hizo?',
    pruebala: {
      contexto: 'Conversaciones',
      caso: '«Cuando un amigo llega tarde decimos que tuvo un imprevisto en el traslado; cuando lo hace alguien nuevo, decimos que le falta compromiso».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'El hecho es idéntico —llegar tarde—, pero cambiamos de criterio según el afecto o la cercanía: con uno miramos las circunstancias y con el otro juzgamos el carácter.',
      queFaltaAveriguar:
        'Quedaría por saber qué ocurrió realmente en ambos casos y acordar una expectativa pareja sobre puntualidad que no dependa de simpatías.',
    },
  },
  {
    id: 'carrete',
    etiquetaCorta: 'Carrete',
    nombre: 'Carrete para seguir el hilo hasta la fuente',
    funcion: 'Rastrear una cifra, noticia o cita hasta su origen y recuperar su contexto.',
    paraQueSirve:
      'Seguir el hilo de un carrete permite llegar al punto donde empezó la costura sin perderse en el enredo. Ante una cifra repetida o una cita suelta, sirve para rastrear quién la publicó primero y qué decía el texto original completo.',
    preguntaGrabada: '¿De dónde salió exactamente este dato y qué decía en su origen?',
    pruebala: {
      contexto: 'Uso de IA',
      caso: '«Un chat de IA cita un supuesto estudio "de Oxford" que afirma que el 80 % de los empleos desaparecerá en tres años, sin enlace ni año».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'Mencionar una universidad conocida sin documento ni fecha puede ser una cita inventada o una cifra sacada de contexto que aparenta autoridad.',
      queFaltaAveriguar:
        'Habría que buscar si el estudio existe, qué metodología usó, si hablaba de automatizar ciertas tareas o de eliminar puestos completos y en qué países.',
    },
  },
  {
    id: 'bisagra',
    etiquetaCorta: 'Bisagra',
    nombre: 'Bisagra para abrir otras explicaciones',
    funcion: 'Proponer otra explicación compatible con los hechos e identificar qué permitiría distinguirlas.',
    paraQueSirve:
      'Una bisagra abre una puerta donde parecía haber solo un muro cerrado. Frente a un hecho que parece tener una única causa, invita a proponer al menos otra explicación compatible y pensar qué dato permitiría distinguirlas.',
    preguntaGrabada: '¿Qué otra explicación encaja con estos hechos y cómo las distinguiríamos?',
    pruebala: {
      contexto: 'Escuela',
      caso: '«Las calificaciones de historia bajaron mucho en el segundo parcial y en la junta concluyen enseguida que el grupo dejó de estudiar».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'Los mismos resultados pueden explicarse también por preguntas confusas, temas no cubiertos en clase o un cambio en los criterios de evaluación.',
      queFaltaAveriguar:
        'Para distinguir entre esas hipótesis serviría revisar en qué reactivos falló la mayoría, comparar con otras materias y escuchar al grupo.',
    },
  },
  {
    id: 'reloj',
    etiquetaCorta: 'Reloj de arena',
    nombre: 'Reloj de arena para aplazar el juicio',
    funcion: 'Hacer una pausa e identificar qué falta saber antes de responder, compartir o actuar.',
    paraQueSirve:
      'Mirar caer la arena marca un respiro breve cuando la prisa nos empuja a reaccionar en automático. Antes de contestar molestos o reenviar una alarma, ayuda a pausar y nombrar qué información falta para decidir con criterio.',
    preguntaGrabada: '¿Qué me falta saber antes de responder, compartir o actuar?',
    pruebala: {
      contexto: 'Conversaciones',
      caso: '«En el chat familiar reenvían un audio alarmante sobre un supuesto fraude en cajeros y piden avisar de inmediato a todo mundo».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'La sensación de urgencia empuja a difundir antes de comprobar, multiplicando el susto; esperar unos minutos permite pasar del impulso a la verificación.',
      queFaltaAveriguar:
        'Faltaría comprobar la fecha del audio, revisar avisos oficiales del banco o de autoridades y confirmar si quien lo mandó conoce la fuente directa.',
    },
  },
  {
    id: 'brujula',
    etiquetaCorta: 'Brújula',
    nombre: 'Brújula del juicio crítico',
    funcion:
      'Reconocer cuándo tendemos a satanizar o glorificar algo y orientar nuestro juicio por las razones y la evidencia.',
    paraQueSirve:
      'Una brújula no señala hacia donde nos gustaría caminar, sino un norte que orienta en medio de posturas extremas. Ayuda a detectar cuándo satanizamos o glorificamos algo; además, recuerda que la evidencia puede justificar un juicio muy favorable o muy crítico, siempre que esté bien fundamentado.',
    preguntaGrabada: '¿Estoy juzgando por razones y evidencia, o por miedo o entusiasmo?',
    pruebala: {
      contexto: 'Uso de IA',
      caso: '«En una mesa de debate, alguien asegura que la IA resolverá todos los problemas humanos y otra persona responde que solo traerá ruina».',
      textoBoton: 'Ver una posible lectura',
      posibleLectura:
        'Ambas posturas pierden el norte: una glorifica la herramienta atribuyéndole milagros y la otra la sataniza ignorando usos valiosos. Evaluar con evidencia permite reconocer logros concretos y riesgos reales al mismo tiempo.',
      queFaltaAveriguar:
        'Quedaría por precisar de qué sistema específico se habla, qué pruebas verificables respaldan su utilidad, quién asume sus costos y qué reglas hacen falta.',
    },
    especialBrujula: {
      norte: 'Razones y evidencia',
      izquierda: 'Satanizar',
      derecha: 'Glorificar',
      ejeCentral: 'Juicio crítico',
      preguntaReverso:
        '¿Qué mérito me cuesta reconocer en lo que critico y qué defecto me cuesta ver en lo que admiro?',
      botonGirarFrente: 'Girar la brújula al reverso',
      botonGirarReverso: 'Volver al frente de la brújula',
    },
  },
];
