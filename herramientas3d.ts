import type { HerramientaId } from './herramientas';

export type Herramienta3DId =
  | 'lentes'
  | 'lampara'
  | 'lupa'
  | 'espejo'
  | 'desarmador'
  | 'nivel'
  | 'carrete'
  | 'llave'
  | 'reloj'
  | 'brujula'
  | 'prisma'
  | 'estetoscopio';

export interface Herramienta3D {
  id: Herramienta3DId;
  etiquetaCorta: string;
  nombre: string;
  /** Explicación breve de dos frases que acompaña al modelo 3D. */
  explicacion: string;
  /** Etiqueta del botón de gesto interactivo propio de esta herramienta. */
  accionGesto: string;
  /** Etiqueta alternativa cuando el gesto admite reinicio o segundo estado. */
  accionGestoAlterna?: string;
  /** Resumen claro de lo que ocurre al activar la herramienta. */
  queOcurre: string;
}

export const TEXTOS_3D = {
  tituloSeccion: 'Explorar la caja en 3D',
  subtituloMesa: 'Caja abierta de doce compartimentos · Arrastra para girar y toca cualquier objeto',
  botonEntrarDesdeInicio: 'Explorar la caja en 3D',
  botonEntrarDesdeFicha: 'Examinar en 3D',
  botonVolver2D: 'Volver a la caja ilustrada',
  botonVolverFicha: 'Volver a la ficha',
  controles: {
    girar: 'Girar',
    acercar: 'Acercar',
    alejar: 'Alejar',
    restablecer: 'Restablecer vista',
    devolver: 'Devolver a la caja',
  },
} as const;

export const HERRAMIENTAS_3D: Herramienta3D[] = [
  {
    id: 'lentes',
    etiquetaCorta: 'Lentes',
    nombre: 'Lentes para identificar falacias',
    explicacion:
      'Ajustan la mirada para distinguir si una idea se sostiene en razones reales o solo en un truco retórico. Ayudan a separar el peso de las pruebas del tono convincente.',
    accionGesto: 'Mirar a través de los lentes',
    accionGestoAlterna: 'Quitar enfoque',
    queOcurre:
      'Al mirar a través de ellos, se resaltan la razón y la conclusión de un argumento breve y aparece la pregunta: «¿Esa razón sostiene lo que se afirma?».',
  },
  {
    id: 'lampara',
    etiquetaCorta: 'Lámpara',
    nombre: 'Lámpara para iluminar supuestos',
    explicacion:
      'Alumbra lo que quedó fuera del foco aunque sostiene todo lo dicho. Sirve para sacar a la luz las condiciones que se dan por sentadas sin decirlas.',
    accionGesto: 'Encender la lámpara',
    accionGestoAlterna: 'Apagar la lámpara',
    queOcurre:
      'Al encenderla, el haz revela una premisa que estaba en la sombra debajo de la frase visible.',
  },
  {
    id: 'lupa',
    etiquetaCorta: 'Lupa',
    nombre: 'Lupa para examinar detalles',
    explicacion:
      'Amplía la fecha, la muestra o la letra pequeña que a simple vista pasa inadvertida. Evita quedarse solo con el impacto rápido de un titular.',
    accionGesto: 'Pasar la lupa sobre el titular',
    accionGestoAlterna: 'Retirar la lupa',
    queOcurre:
      'Al pasarla sobre un titular, amplía la fecha y la letra pequeña que permiten interpretarlo con precisión.',
  },
  {
    id: 'espejo',
    etiquetaCorta: 'Espejo',
    nombre: 'Espejo de sesgos propios',
    explicacion:
      'Vuelve la atención hacia quien juzga para revisar si el deseo de tener razón está inclinando la balanza. Permite medir la exigencia que aplicamos a nuestras propias creencias.',
    accionGesto: 'Girar el espejo hacia ti',
    accionGestoAlterna: 'Volver el espejo',
    queOcurre:
      'Al girarlo hacia quien juega, muestra la pregunta «Si este dato contradijera lo que creo, ¿le exigiría las mismas pruebas?».',
  },
  {
    id: 'desarmador',
    etiquetaCorta: 'Desarmador',
    nombre: 'Desarmador de argumentos',
    explicacion:
      'Desmonta una afirmación en sus piezas básicas para revisar cada parte sin prisa. Distingue qué se afirma, con qué razón y sobre qué evidencia.',
    accionGesto: 'Girar el mango',
    accionGestoAlterna: 'Reunir las piezas',
    queOcurre:
      'Al girar el mango, la afirmación se desmonta en tres piezas separadas: propuesta, razón y evidencia.',
  },
  {
    id: 'nivel',
    etiquetaCorta: 'Nivel',
    nombre: 'Nivel de doble vara',
    explicacion:
      'Comprueba si medimos con la misma vara cuando cambia la persona que actúa. La burbuja visible dentro del tubo muestra enseguida cuándo inclinamos el criterio.',
    accionGesto: 'Intercambiar nombres',
    accionGestoAlterna: 'Evaluar con criterio parejo',
    queOcurre:
      'Muestra dos personas realizando la misma acción; al intercambiar sus nombres, la burbuja se inclina cuando aplicamos criterios distintos.',
  },
  {
    id: 'carrete',
    etiquetaCorta: 'Carrete',
    nombre: 'Carrete para seguir el hilo hasta la fuente',
    explicacion:
      'Permite desandar el camino de una cifra o captura hasta el lugar donde nació. Recupera el contexto completo antes de dar por bueno un dato suelto.',
    accionGesto: 'Jalar el hilo',
    accionGestoAlterna: 'Enrollar el hilo',
    queOcurre:
      'Al jalar el hilo, recorres paso a paso el trayecto desde el mensaje reenviado hasta la publicación y el documento de origen.',
  },
  {
    id: 'llave',
    etiquetaCorta: 'Llave',
    nombre: 'Llave para abrir otras explicaciones',
    explicacion:
      'Abre la puerta a más de una hipótesis cuando un hecho parece tener una sola causa. Invita a pensar qué dato permitiría decidir entre ellas.',
    accionGesto: 'Girar la llave en la cerradura',
    accionGestoAlterna: 'Cerrar la cerradura',
    queOcurre:
      'Al girarla, se abren dos explicaciones posibles para un mismo hecho y aparece la pregunta «¿Qué dato ayudaría a distinguirlas?».',
  },
  {
    id: 'reloj',
    etiquetaCorta: 'Reloj de arena',
    nombre: 'Reloj de arena para aplazar el juicio',
    explicacion:
      'Marca una pausa breve cuando la prisa empuja a contestar o compartir en automático. Ayuda a nombrar qué información falta antes de tomar postura.',
    accionGesto: 'Voltear el reloj',
    accionGestoAlterna: 'Reiniciar arena',
    queOcurre:
      'Al voltearlo, cae la arena dorada y aparece «Antes de responder, me falta saber…» para reflexionar a tu ritmo.',
  },
  {
    id: 'brujula',
    etiquetaCorta: 'Brújula',
    nombre: 'Brújula de juicio crítico',
    explicacion:
      'Orienta el juicio hacia las razones y la evidencia para no caer en satanizar ni glorificar. Al girarla, recuerda revisar méritos en lo criticado y defectos en lo admirado.',
    accionGesto: 'Orientar al norte / Dar la vuelta',
    queOcurre:
      'Al tocarla, la aguja busca el norte («Razones y evidencia»); al darle la vuelta, se lee la pregunta grabada en el reverso.',
  },
  {
    id: 'prisma',
    etiquetaCorta: 'Prisma',
    nombre: 'Prisma para distinguir matices',
    explicacion:
      'Descompone una etiqueta general en los distintos grados o prácticas que esconde adentro. Evita debatir en blanco y negro temas que admiten matices.',
    accionGesto: 'Girar el prisma',
    accionGestoAlterna: 'Reunir el haz',
    queOcurre:
      'Al girarlo, un haz de luz se despliega en colores y cada color muestra un matiz distinto de «usar IA en una tarea».',
  },
  {
    id: 'estetoscopio',
    etiquetaCorta: 'Estetoscopio',
    nombre: 'Estetoscopio para escuchar lo que al otro le importa',
    explicacion:
      'Acerca la escucha a las preocupaciones reales que están debajo de un desacuerdo. Ayuda a responder a lo que de verdad importa a la otra persona.',
    accionGesto: 'Acercar la campana',
    accionGestoAlterna: 'Cambiar de testimonio',
    queOcurre:
      'Al acercar la campana a dos testimonios sobre un desacuerdo, revela qué le preocupa a cada persona y cierra con «¿Entendí bien lo que te importa?».',
  },
];

/**
 * Mapea un identificador de ficha 2D hacia su equivalente en la caja 3D.
 * Para «regla» (propia de la bandeja 2D) abre la vista general de la caja 3D.
 */
export function map2dTo3dToolId(id2d: HerramientaId): Herramienta3DId | null {
  if (id2d === 'regla') {
    return null;
  }
  if (id2d === 'bisagra') {
    return 'llave';
  }
  return id2d;
}
