import { useState } from 'react';
import {
  Compass,
  Eye,
  KeyRound,
  Lightbulb,
  RotateCw,
  Scale,
  Search,
  Sparkles,
  Stethoscope,
  Timer,
  Wrench,
} from 'lucide-react';
import type { Herramienta3D, Herramienta3DId } from '../data/herramientas3d';

export interface GestureState {
  active: boolean;
  step: number;
}

interface ToolGestureStageProps {
  herramienta: Herramienta3D;
  gesture: GestureState;
  onUpdateGesture: (next: GestureState) => void;
}

function getActionIcon(id: Herramienta3DId) {
  switch (id) {
    case 'lentes':
      return Eye;
    case 'lampara':
      return Lightbulb;
    case 'lupa':
      return Search;
    case 'espejo':
      return RotateCw;
    case 'desarmador':
      return Wrench;
    case 'nivel':
      return Scale;
    case 'carrete':
      return Sparkles;
    case 'llave':
      return KeyRound;
    case 'reloj':
      return Timer;
    case 'brujula':
      return Compass;
    case 'prisma':
      return Sparkles;
    case 'estetoscopio':
      return Stethoscope;
  }
}

/**
 * Panel interactivo que acompaña al modelo 3D levantado:
 * muestra el gesto concreto y el cambio pedagógico de cada una de las 12 herramientas.
 */
export function ToolGestureStage({
  herramienta,
  gesture,
  onUpdateGesture,
}: ToolGestureStageProps) {
  const [reflectionNote, setReflectionNote] = useState('');
  const Icon = getActionIcon(herramienta.id);

  const handlePrimaryGesture = () => {
    if (herramienta.id === 'carrete') {
      const nextStep = (gesture.step + 1) % 4;
      onUpdateGesture({ active: nextStep > 0, step: nextStep });
      return;
    }
    if (herramienta.id === 'brujula') {
      // step 0 = norte, step 1 = reverso grabado
      const nextStep = gesture.step === 0 ? 1 : 0;
      onUpdateGesture({ active: true, step: nextStep });
      return;
    }
    if (herramienta.id === 'estetoscopio') {
      if (!gesture.active) {
        onUpdateGesture({ active: true, step: 0 });
      } else {
        onUpdateGesture({ active: true, step: gesture.step === 0 ? 1 : 0 });
      }
      return;
    }
    if (herramienta.id === 'nivel') {
      if (!gesture.active) {
        onUpdateGesture({ active: true, step: 1 });
      } else if (gesture.step === 1) {
        onUpdateGesture({ active: true, step: 2 });
      } else {
        onUpdateGesture({ active: false, step: 0 });
      }
      return;
    }

    onUpdateGesture({ active: !gesture.active, step: gesture.active ? 0 : 1 });
  };

  const buttonLabel = (() => {
    if (herramienta.id === 'carrete') {
      if (gesture.step === 0) return 'Jalar el hilo (paso 1)';
      if (gesture.step === 1) return 'Seguir jalando hasta la publicación';
      if (gesture.step === 2) return 'Llegar al documento de origen';
      return 'Enrollar el hilo';
    }
    if (herramienta.id === 'brujula') {
      return gesture.step === 1 ? 'Ver frente (buscar el norte)' : 'Dar la vuelta al reverso';
    }
    if (herramienta.id === 'nivel') {
      if (!gesture.active) return 'Intercambiar nombres';
      if (gesture.step === 1) return 'Nivelar con el mismo criterio';
      return 'Reiniciar comparación';
    }
    if (herramienta.id === 'estetoscopio') {
      if (!gesture.active) return 'Acercar la campana';
      return gesture.step === 0 ? 'Escuchar al segundo testimonio' : 'Escuchar al primer testimonio';
    }
    return gesture.active && herramienta.accionGestoAlterna
      ? herramienta.accionGestoAlterna
      : herramienta.accionGesto;
  })();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handlePrimaryGesture}
          className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F] px-4 py-2.5 text-sm font-semibold text-[#FCF9F2] shadow-xs transition-colors hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] cursor-pointer"
        >
          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{buttonLabel}</span>
        </button>

        {herramienta.id === 'brujula' && (
          <button
            type="button"
            onClick={() => onUpdateGesture({ active: true, step: 0 })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#8E6932]/55 bg-[#FAF5EB] px-3 py-2 text-xs font-semibold text-[#3B2A18] transition-colors hover:bg-[#EFE4D1] cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Tocar aguja al norte</span>
          </button>
        )}
      </div>

      {/* Área interactiva específica de cada herramienta */}
      <div className="rounded-xl border border-[#D8CBB8] bg-[#FAF6EE] p-4 text-sm text-[#241C16] space-y-2.5">
        {herramienta.id === 'lentes' && (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A5E42]">
              Argumento breve
            </p>
            <p className="leading-relaxed">
              <span
                className={
                  gesture.active
                    ? 'rounded bg-[#DBEAFE] px-1.5 py-0.5 font-semibold text-[#1E3A5F]'
                    : ''
                }
              >
                «Muchos conocidos recomiendan esa aplicación»
              </span>
              {', así que '}
              <span
                className={
                  gesture.active
                    ? 'rounded bg-[#FDE68A] px-1.5 py-0.5 font-semibold text-[#5C340A]'
                    : ''
                }
              >
                «seguro protege tus datos personales»
              </span>
              .
            </p>
            {gesture.active && (
              <p className="pt-1 text-xs sm:text-sm font-semibold text-[#1E3A5F]">
                Razón (azul) y conclusión (ámbar) separadas: ¿Esa razón sostiene lo que se afirma?
              </p>
            )}
          </>
        )}

        {herramienta.id === 'lampara' && (
          <>
            <p className="font-medium text-[#2A1E14]">«Quien quiso asistir pudo hacerlo»</p>
            {gesture.active ? (
              <div className="rounded-lg bg-[#FFF6D6] border border-[#E0B95A] p-3 text-[#261B0A]">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#7B5312] mb-1">
                  Premisa iluminada debajo
                </p>
                <p className="font-semibold">«Todas las personas tenían tiempo y permiso»</p>
              </div>
            ) : (
              <p className="text-xs text-[#6B5642]">
                Enciende la lámpara para alumbrar el supuesto que permanece en la sombra.
              </p>
            )}
          </>
        )}

        {herramienta.id === 'lupa' && (
          <>
            <p className="font-serif text-base font-semibold text-[#1F1812]">
              «Nuevo hábito garantiza resultados inmediatos»
            </p>
            {gesture.active ? (
              <div className="rounded-lg bg-[#EEF4F8] border border-[#BFD0DF] p-3 text-xs sm:text-sm text-[#1E3A5F]">
                <p className="font-semibold">Detalle ampliado al pie del estudio:</p>
                <p>Publicado en 2019 · Muestra de 14 personas · Sin grupo de control.</p>
              </div>
            ) : (
              <p className="text-xs text-[#6B5642]">
                Pasa la lupa sobre el titular para acercar la fecha y la letra pequeña.
              </p>
            )}
          </>
        )}

        {herramienta.id === 'espejo' && (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A5E42]">
              Reflejo personal
            </p>
            {gesture.active ? (
              <p className="font-serif text-base font-semibold text-[#1E3A5F] leading-snug">
                «Si este dato contradijera lo que creo, ¿le exigiría las mismas pruebas?»
              </p>
            ) : (
              <p className="text-xs text-[#6B5642]">
                Gira el espejo hacia ti para revisar con qué exigencia evalúas lo que ya prefieres creer.
              </p>
            )}
          </>
        )}

        {herramienta.id === 'desarmador' && (
          <>
            <p className="font-medium text-[#2A1E14]">
              «Prohibir celulares en el aula mejora las calificaciones porque evita distracciones».
            </p>
            {gesture.active && (
              <ul className="space-y-1.5 pt-1 text-xs sm:text-sm">
                <li>
                  <strong className="text-[#1E3A5F]">Lo que se propone:</strong> prohibir celulares en clase.
                </li>
                <li>
                  <strong className="text-[#8B5A12]">La razón que se ofrece:</strong> evita distracciones.
                </li>
                <li>
                  <strong className="text-[#8E2D24]">La evidencia que la respalda:</strong> por verificar en evaluaciones reales del grupo.
                </li>
              </ul>
            )}
          </>
        )}

        {herramienta.id === 'nivel' && (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A5E42]">
              Misma acción: entregar el informe con un día de retraso
            </p>
            <div className="grid grid-cols-1 gap-2 text-xs sm:text-sm">
              <div className="rounded-md border border-[#DCD0BE] bg-white px-3 py-2">
                <strong>{gesture.step >= 1 ? 'Marcos (nuevo en el equipo)' : 'Sofía (amiga cercana)'}:</strong>{' '}
                {gesture.step === 1
                  ? '«Seguro le faltó organización» (la burbuja se inclina).'
                  : '«Tuvo una semana difícil, se entiende». '}
              </div>
              <div className="rounded-md border border-[#DCD0BE] bg-white px-3 py-2">
                <strong>{gesture.step >= 1 ? 'Sofía (amiga cercana)' : 'Marcos (nuevo en el equipo)'}:</strong>{' '}
                {gesture.step === 1
                  ? '«Seguro tuvo una emergencia» (doble vara detectada).'
                  : gesture.step === 2
                    ? 'Mismo criterio para ambos: revisar qué obstáculo hubo.'
                    : '«Le falta compromiso».'}
              </div>
            </div>
          </>
        )}

        {herramienta.id === 'carrete' && (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7A5E42]">
              Recorrido del hilo ({gesture.step}/3)
            </p>
            <ol className="space-y-1.5 text-xs sm:text-sm">
              <li className={gesture.step >= 1 ? 'font-semibold text-[#1F1812]' : 'text-[#7C6854]'}>
                1. Mensaje reenviado: «Un estudio dice que el 90 % falla».
              </li>
              <li className={gesture.step >= 2 ? 'font-semibold text-[#1E3A5F]' : 'text-[#9E8B78]'}>
                2. Publicación original: nota de blog que resumía una sola encuesta escolar.
              </li>
              <li className={gesture.step >= 3 ? 'font-semibold text-[#8E2D24]' : 'text-[#9E8B78]'}>
                3. Documento de origen: hablaba solo de ejercicios sin revisión, no de toda la materia.
              </li>
            </ol>
          </>
        )}

        {herramienta.id === 'llave' && (
          <>
            <p className="font-medium text-[#2A1E14]">
              Hecho: «Bajó la asistencia al taller de lectura este mes».
            </p>
            {gesture.active && (
              <div className="space-y-2 pt-1 text-xs sm:text-sm">
                <p>
                  <strong className="text-[#1E3A5F]">Puerta 1:</strong> el horario chocó con exámenes finales.
                </p>
                <p>
                  <strong className="text-[#8E2D24]">Puerta 2:</strong> los textos elegidos no conectaron con el grupo.
                </p>
                <p className="font-semibold text-[#2A1E14] pt-1">
                  «¿Qué dato ayudaría a distinguirlas?»
                </p>
              </div>
            )}
          </>
        )}

        {herramienta.id === 'reloj' && (
          <>
            <p className="font-serif text-base font-semibold text-[#1E3A5F]">
              {gesture.active
                ? '«Antes de responder, me falta saber…»'
                : 'Voltea el reloj para tomar una pausa antes de responder o compartir.'}
            </p>
            {gesture.active && (
              <label className="block space-y-1">
                <span className="text-xs text-[#5E4A37]">
                  Anota qué dato necesitas comprobar a tu ritmo:
                </span>
                <input
                  type="text"
                  value={reflectionNote}
                  onChange={(e) => setReflectionNote(e.target.value)}
                  placeholder="Por ejemplo: fecha original o versión de la otra parte…"
                  className="w-full rounded-md border border-[#CDBEAA] bg-white px-3 py-1.5 text-sm text-[#1F1812] focus:outline-2 focus:outline-[#1E3A5F]"
                />
              </label>
            )}
          </>
        )}

        {herramienta.id === 'brujula' && (
          <>
            {gesture.step === 1 ? (
              <div className="rounded-lg bg-[#F4E6C5] border border-[#C89A40] p-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B4A14] mb-1">
                  Grabado en el reverso
                </p>
                <p className="font-serif text-sm sm:text-base font-semibold text-[#241709]">
                  «¿Qué mérito me cuesta reconocer en lo que critico o qué defecto me cuesta ver en lo que admiro?»
                </p>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-[#2A1E14]">
                Frente de la brújula: <strong>Satanizar</strong> a la izquierda,{' '}
                <strong>Glorificar</strong> a la derecha, <strong>Juicio crítico</strong> en el eje y{' '}
                <strong>Razones y evidencia</strong> al norte.
              </p>
            )}
          </>
        )}

        {herramienta.id === 'prisma' && (
          <>
            <p className="font-medium text-[#2A1E14]">
              Frase general: «Usar IA en una tarea».
            </p>
            {gesture.active ? (
              <ul className="space-y-1.5 text-xs sm:text-sm pt-1">
                <li>
                  <span className="font-semibold text-[#B45309]">Haz ámbar:</span> corregir ortografía y puntuación.
                </li>
                <li>
                  <span className="font-semibold text-[#1D4ED8]">Haz azul:</span> pedir una objeción para fortalecer tus ideas.
                </li>
                <li>
                  <span className="font-semibold text-[#B91C1C]">Haz carmesí:</span> encargar el texto completo sin pensar.
                </li>
              </ul>
            ) : (
              <p className="text-xs text-[#6B5642]">
                Gira el prisma para desplegar los matices de color dentro de una misma etiqueta.
              </p>
            )}
          </>
        )}

        {herramienta.id === 'estetoscopio' && (
          <>
            {!gesture.active ? (
              <p className="text-xs sm:text-sm text-[#5E4A37]">
                Acerca la campana del estetoscopio para escuchar qué le preocupa a cada persona en el desacuerdo.
              </p>
            ) : (
              <div className="space-y-2">
                <div className="rounded-lg border border-[#C8D4DF] bg-white p-3 text-xs sm:text-sm">
                  <p className="font-semibold text-[#1E3A5F] mb-1">
                    {gesture.step === 0
                      ? 'Testimonio 1 · Estudiante que pide usar herramientas digitales'
                      : 'Testimonio 2 · Docente que pide entregas hechas a mano'}
                  </p>
                  <p>
                    {gesture.step === 0
                      ? 'Le preocupa no quedarse atrás en herramientas que ya le piden en prácticas profesionales.'
                      : 'Le preocupa que la prisa por entregar borre el proceso de aprender a argumentar por cuenta propia.'}
                  </p>
                </div>
                <p className="font-serif text-sm sm:text-base font-semibold text-[#1E3A5F]">
                  «¿Entendí bien lo que te importa?»
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
