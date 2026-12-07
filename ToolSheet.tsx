import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Box, ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react';
import {
  TEXTOS_GENERALES,
  type Herramienta,
  type HerramientaId,
} from '../data/herramientas';
import { TEXTOS_3D } from '../data/herramientas3d';
import { splitHighlightText } from '../utils/toolbox';
import { CompassInstrument } from './CompassInstrument';
import { ToolIllustration } from './ToolIllustrations';

interface ToolSheetProps {
  herramienta: Herramienta;
  indiceActual: number;
  totalHerramientas: number;
  onClose: () => void;
  onExamineIn3D: (id: HerramientaId) => void;
  onSelectPrev: () => void;
  onSelectNext: () => void;
}

/**
 * Ficha detallada de cada herramienta con los cinco elementos requeridos:
 * 1. Ilustración ampliada y nombre (con brújula especial o lámpara encendible).
 * 2. «¿Para qué sirve?»
 * 3. «La pregunta que lleva grabada»
 * 4. «Pruébala» (caso cotidiano de dos líneas + lectura revelable al pulsar el botón).
 * 5. «Volver a la caja» + navegación por teclado (Escape y flechas).
 */
export function ToolSheet({
  herramienta,
  indiceActual,
  totalHerramientas,
  onClose,
  onExamineIn3D,
  onSelectPrev,
  onSelectNext,
}: ToolSheetProps) {
  const [revealed, setRevealed] = useState(false);
  const backButtonRef = useRef<HTMLButtonElement>(null);

  // Reinicia el estado de lectura y enfoca la ficha al cambiar de herramienta
  useEffect(() => {
    setRevealed(false);
    backButtonRef.current?.focus();
  }, [herramienta.id]);

  // Cierre con Escape y navegación lateral con flechas de teclado
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onSelectPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onSelectNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onSelectPrev, onSelectNext]);

  const esLampara = herramienta.id === 'lampara';
  const segmentosCaso = splitHighlightText(
    herramienta.pruebala.caso,
    revealed ? herramienta.pruebala.fraseIluminada : undefined,
  );

  return (
    <div
      className="min-h-screen workbench-surface px-3 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-6 flex flex-col items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ficha-titulo"
    >
      <div className="w-full max-w-[1040px]">
        {/* Barra superior de retorno y recorrido */}
        <div className="flex items-center justify-between gap-4 mb-3.5 sm:mb-4">
          <button
            ref={backButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-lg border border-[#7B5B3B]/45 bg-[#FAF5EB] px-4 py-2 text-sm sm:text-base font-semibold text-[#2A1E14] shadow-xs transition-colors hover:bg-[#EFE4D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{TEXTOS_GENERALES.botonVolver}</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="text-xs sm:text-sm font-medium tabular-nums text-[#5E4A37] whitespace-nowrap">
              Herramienta {indiceActual + 1} de {totalHerramientas}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onSelectPrev}
                aria-label="Herramienta anterior"
                title="Herramienta anterior (Flecha izquierda)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#7B5B3B]/35 bg-[#FAF5EB] text-[#2A1E14] transition-colors hover:bg-[#EFE4D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onSelectNext}
                aria-label="Herramienta siguiente"
                title="Herramienta siguiente (Flecha derecha)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#7B5B3B]/35 bg-[#FAF5EB] text-[#2A1E14] transition-colors hover:bg-[#EFE4D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Ficha editorial principal */}
        <article className="rounded-2xl bg-[#FCF9F2] border border-[#CDBEAA] shadow-[0_20px_48px_-20px_rgba(38,24,10,0.28)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* COLUMNA IZQUIERDA (1. Ilustración ampliada y nombre) */}
            <div className="lg:col-span-5 bg-[#F2E9DA] border-b lg:border-b-0 lg:border-r border-[#D6C7B2] p-6 sm:p-8 flex flex-col items-center justify-center text-center">
              {herramienta.especialBrujula ? (
                <CompassInstrument
                  key={herramienta.id}
                  config={herramienta.especialBrujula}
                />
              ) : (
                <div
                  className={`w-full max-w-[280px] aspect-[4/3] flex items-center justify-center rounded-xl transition-colors duration-300 ${
                    esLampara && revealed
                      ? 'bg-amber-50/90 shadow-[inset_0_0_48px_rgba(245,180,65,0.32)]'
                      : 'bg-[#FAF5EB]/70'
                  } border border-[#D7C9B4] p-4`}
                >
                  <ToolIllustration
                    id={herramienta.id}
                    isLit={esLampara && revealed}
                    className="w-48 h-36 sm:w-56 sm:h-42"
                  />
                </div>
              )}

              <h1
                id="ficha-titulo"
                className="mt-6 font-serif text-2xl sm:text-3xl font-semibold text-[#1E1711] leading-tight text-balance"
              >
                {herramienta.nombre}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-[#5C4936] leading-relaxed max-w-sm">
                {herramienta.funcion}
              </p>

              <button
                type="button"
                onClick={() => onExamineIn3D(herramienta.id)}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#7B5B3B]/45 bg-[#FAF5EB] px-4 py-2 text-sm font-semibold text-[#1E3A5F] shadow-xs transition-colors hover:bg-[#EFE4D1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] whitespace-nowrap cursor-pointer"
              >
                <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{TEXTOS_3D.botonEntrarDesdeFicha}</span>
              </button>
            </div>

            {/* COLUMNA DERECHA (2. ¿Para qué sirve?, 3. Pregunta grabada, 4. Pruébala) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-5">
                {/* 2. ¿Para qué sirve? */}
                <section aria-labelledby="sec-para-que-sirve">
                  <h2
                    id="sec-para-que-sirve"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#785C40] mb-2"
                  >
                    {TEXTOS_GENERALES.encabezadosFicha.paraQueSirve}
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed text-[#251D16] max-w-[65ch]">
                    {herramienta.paraQueSirve}
                  </p>
                </section>

                <hr className="border-[#E4D9C8]" />

                {/* 3. La pregunta que lleva grabada */}
                <section aria-labelledby="sec-pregunta-grabada">
                  <h2
                    id="sec-pregunta-grabada"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-[#785C40] mb-2"
                  >
                    {TEXTOS_GENERALES.encabezadosFicha.preguntaGrabada}
                  </h2>
                  <div className="rounded-xl bg-[#F4ECE0] border border-[#D4C3AA] px-5 py-3.5 sm:px-6 sm:py-4">
                    <p className="font-serif text-xl sm:text-2xl font-semibold text-[#1E3A5F] leading-snug text-balance">
                      {herramienta.preguntaGrabada}
                    </p>
                  </div>
                </section>

                <hr className="border-[#E4D9C8]" />

                {/* 4. Pruébala */}
                <section aria-labelledby="sec-pruebala">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                    <h2
                      id="sec-pruebala"
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-[#785C40]"
                    >
                      {TEXTOS_GENERALES.encabezadosFicha.pruebala}
                    </h2>
                    <span className="text-xs sm:text-sm font-medium text-[#6C5742]">
                      Caso cotidiano · {herramienta.pruebala.contexto}
                    </span>
                  </div>

                  {/* Caso de dos líneas (con iluminación especial en la lámpara al encenderla) */}
                  <blockquote className="rounded-xl bg-[#FAF6EE] border border-[#DCD0BE] px-5 py-3.5 text-base sm:text-lg leading-relaxed text-[#1F1812]">
                    {segmentosCaso.map((seg, idx) =>
                      seg.iluminado ? (
                        <mark
                          key={idx}
                          className="rounded px-1 py-0.5 bg-[#FBE285] text-[#1A130B] font-semibold shadow-[0_0_18px_rgba(245,180,50,0.55)]"
                        >
                          {seg.texto}
                        </mark>
                      ) : (
                        <span key={idx}>{seg.texto}</span>
                      ),
                    )}
                  </blockquote>

                  {!revealed ? (
                    <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <p className="text-sm text-[#5E4B38]">{TEXTOS_GENERALES.pistaPausa}</p>
                      <button
                        type="button"
                        onClick={() => setRevealed(true)}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E3A5F] px-5 py-2.5 text-sm sm:text-base font-semibold text-[#FCF9F2] shadow-xs transition-colors hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {esLampara && <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        <span>{herramienta.pruebala.textoBoton}</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`mt-4 rounded-xl border p-5 animate-lamp-beam ${
                        esLampara
                          ? 'bg-[#FFF9E6] border-[#DFB95B]'
                          : 'bg-[#F4F6F8] border-[#C7D2DE]'
                      }`}
                    >
                      <p className="text-base sm:text-[17px] leading-relaxed text-[#1E1711]">
                        {herramienta.pruebala.posibleLectura}
                      </p>

                      {herramienta.pruebala.queFaltaAveriguar && (
                        <div className="mt-3 pt-3 border-t border-[#D8CBB8]/70">
                          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5B4836] mb-1">
                            {TEXTOS_GENERALES.encabezadosFicha.porAveriguar}
                          </h3>
                          <p className="text-sm sm:text-base leading-relaxed text-[#362B20]">
                            {herramienta.pruebala.queFaltaAveriguar}
                          </p>
                        </div>
                      )}

                      <div className="mt-4 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setRevealed(false)}
                          className="text-xs sm:text-sm font-medium text-[#5A4837] underline underline-offset-4 hover:text-[#1E1711] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] cursor-pointer"
                        >
                          Ocultar lectura para volver a pensar
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              </div>

              {/* 5. Pie de ficha con «Volver a la caja» y atajo Escape */}
              <div className="pt-4 border-t border-[#E4D9C8] flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#6C5742]">
                  Pulsa <kbd className="font-sans font-semibold px-1.5 py-0.5 rounded border border-[#CDBEAA] bg-[#F5EFE4] text-[#2A1E14]">Esc</kbd> para volver o usa las flechas para cambiar de herramienta.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-[#7B5B3B]/50 bg-[#F4ECE0] px-5 py-2.5 text-sm sm:text-base font-semibold text-[#2A1E14] transition-colors hover:bg-[#EAE0CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] whitespace-nowrap cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{TEXTOS_GENERALES.botonVolver}</span>
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export type { HerramientaId };
