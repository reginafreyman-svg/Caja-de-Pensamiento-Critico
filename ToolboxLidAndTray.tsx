import type { RefObject } from 'react';
import { Box } from 'lucide-react';
import {
  TEXTOS_GENERALES,
  type Herramienta,
  type HerramientaId,
} from '../data/herramientas';
import { TEXTOS_3D } from '../data/herramientas3d';
import { ToolIllustration } from './ToolIllustrations';

interface ToolboxLidAndTrayProps {
  herramientas: readonly Herramienta[];
  onSelectTool: (id: HerramientaId, triggerEl: HTMLButtonElement) => void;
  onOpen3D: () => void;
  lastSelectedId: HerramientaId | null;
  lastTriggerRef: RefObject<HTMLButtonElement | null>;
}

/**
 * Vista principal cenital (desde arriba) de la caja de herramientas abierta.
 * - Tapa superior con bisagras de latón e inscripción editorial.
 * - Bandeja inferior con once compartimentos independientes:
 *   2 columnas en celular y 4 columnas en escritorio/proyector.
 */
export function ToolboxLidAndTray({
  herramientas,
  onSelectTool,
  onOpen3D,
  lastSelectedId,
  lastTriggerRef,
}: ToolboxLidAndTrayProps) {
  return (
    <main className="min-h-screen workbench-surface px-3 py-4 sm:px-6 sm:py-6 lg:px-10 lg:py-2.5 flex flex-col items-center justify-center">
      <div className="w-full max-w-[1160px]">
        {/* Caja de madera abierta (vista desde arriba) */}
        <section
          aria-label="Caja de herramientas abierta"
          className="toolbox-wood-frame rounded-2xl p-3 sm:p-4 lg:p-4 relative"
        >
          {/* Broches superiores de latón en el borde de la tapa */}
          <div
            className="flex items-center justify-between px-6 sm:px-14 -mt-3.5 mb-1.5 lg:mb-1"
            aria-hidden="true"
          >
            <div className="w-12 h-3 rounded-t-md bg-gradient-to-b from-[#DFB763] to-[#9B7228] border border-[#261E18] shadow-xs" />
            <div className="w-12 h-3 rounded-t-md bg-gradient-to-b from-[#DFB763] to-[#9B7228] border border-[#261E18] shadow-xs" />
          </div>

          {/* TAPA INTERIOR DE LA CAJA */}
          <header className="toolbox-lid-interior rounded-xl px-5 py-4 sm:px-8 sm:py-5 lg:py-2.5 text-center relative">
            {/* Tornillos de latón en las esquinas del revestimiento */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-3 left-3 w-2.5 h-2.5 rounded-full bg-[#B78A38] border border-[#3E2A17]/60"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-[#B78A38] border border-[#3E2A17]/60"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute bottom-3 left-3 w-2.5 h-2.5 rounded-full bg-[#B78A38] border border-[#3E2A17]/60"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute bottom-3 right-3 w-2.5 h-2.5 rounded-full bg-[#B78A38] border border-[#3E2A17]/60"
            />

            <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#6A523B] mb-0.5">
              {TEXTOS_GENERALES.subtituloCurso}
            </p>
            <h1 className="font-serif text-[clamp(1.55rem,2.7vw,2.2rem)] leading-[1.12] font-semibold text-[#1F1812] text-balance mx-auto max-w-3xl">
              {TEXTOS_GENERALES.tituloProyecto}
            </h1>
            <p className="mt-1 text-sm font-semibold text-[#584534]">Autor y creador: Emilio Martínez Castrejón</p>
            <p className="text-xs text-[#584534]">Obra invitada · Huellas por venir · Ecología StoryQIA</p>
            <p className="mt-1 text-base sm:text-lg lg:text-base font-medium text-[#3A2B1D] text-balance mx-auto max-w-2xl">
              {TEXTOS_GENERALES.inscripcionTapa}
            </p>
            <div className="mt-2.5 lg:mt-2 flex justify-center">
              <button
                type="button"
                onClick={onOpen3D}
                className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A5F] px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#FCF9F2] shadow-xs transition-colors hover:bg-[#162C49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F] whitespace-nowrap cursor-pointer"
              >
                <Box className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{TEXTOS_3D.botonEntrarDesdeInicio}</span>
              </button>
            </div>
          </header>

          {/* BISAGRAS DE LATÓN ENTRE LA TAPA Y LA BANDEJA */}
          <div
            className="flex items-center justify-around px-10 sm:px-24 my-2 sm:my-2.5 lg:my-1.5"
            aria-hidden="true"
          >
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="w-16 sm:w-20 h-3 rounded-sm bg-gradient-to-b from-[#DFB763] via-[#B78A38] to-[#87621E] border border-[#261E18] flex items-center justify-between px-2 shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#3A2711]" />
                <span className="w-3 h-[2px] bg-[#3A2711]/60" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#3A2711]" />
              </div>
            ))}
          </div>

          {/* BANDEJA CON LOS ONCE COMPARTIMENTOS */}
          <div className="toolbox-tray-well rounded-xl p-2.5 sm:p-3 lg:p-3">
            <ul
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-3"
              aria-label="Once herramientas de pensamiento crítico"
            >
              {herramientas.map((herramienta, index) => {
                const isBrujula = herramienta.id === 'brujula';
                const numero = String(index + 1).padStart(2, '0');
                const wasLastSelected = lastSelectedId === herramienta.id;

                return (
                  <li
                    key={herramienta.id}
                    className={isBrujula ? 'lg:col-span-2' : undefined}
                  >
                    <button
                      ref={wasLastSelected ? lastTriggerRef : undefined}
                      type="button"
                      onClick={(e) => onSelectTool(herramienta.id, e.currentTarget)}
                      aria-label={`${herramienta.etiquetaCorta}: ${herramienta.nombre}`}
                      className={`compartment-slot relative group w-full h-full rounded-lg p-3 sm:p-3.5 lg:p-2.5 flex ${
                        isBrujula
                          ? 'flex-col lg:flex-row lg:items-center lg:justify-center lg:gap-6'
                          : 'flex-col items-center justify-between'
                      } items-center text-center cursor-pointer focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#F5C156] min-h-[150px] sm:min-h-[164px] lg:min-h-[132px]`}
                    >
                      {/* Índice editorial discreto en la esquina del compartimento */}
                      <span
                        aria-hidden="true"
                        className={`self-start text-[11px] font-medium tabular-nums text-[#7C6650] ${
                          isBrujula ? 'lg:absolute lg:top-2.5 lg:left-3.5' : ''
                        }`}
                      >
                        {numero}
                      </span>

                      <div
                        className={`flex items-center justify-center transition-transform duration-200 group-hover:scale-[1.04] ${
                          isBrujula ? 'my-1 lg:my-0' : 'my-0.5 sm:my-1 lg:my-0'
                        }`}
                      >
                        <ToolIllustration
                          id={herramienta.id}
                          className={
                            isBrujula
                              ? 'w-28 h-22 sm:w-30 sm:h-24 lg:w-28 lg:h-20'
                              : 'w-28 h-22 sm:w-30 sm:h-24 lg:w-26 lg:h-20'
                          }
                        />
                      </div>

                      <div className={isBrujula ? 'lg:text-left lg:max-w-[220px]' : 'w-full'}>
                        <span className="block font-serif text-base sm:text-lg font-semibold text-[#1F1812] leading-tight group-hover:text-[#1E3A5F] transition-colors">
                          {herramienta.etiquetaCorta}
                        </span>
                        {isBrujula && (
                          <span className="hidden lg:block mt-1 text-xs leading-snug text-[#5C4936]">
                            Instrumento especial de orientación con reverso grabado
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Asa frontal inferior de la caja */}
          <div className="flex justify-center mt-2.5 sm:mt-3 lg:mt-2" aria-hidden="true">
            <div className="w-32 sm:w-44 h-3 rounded-full bg-gradient-to-b from-[#D4A952] to-[#8A6320] border border-[#24180E] shadow-sm" />
          </div>
        </section>

        {/* Pie discreto para contexto de taller y accesibilidad */}
        <footer className="mt-2.5 px-2 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-[#584534] text-center sm:text-left">
          <p>{TEXTOS_GENERALES.pieCaja}</p>
          <p className="text-[#6F5943] whitespace-nowrap shrink-0">
            11 herramientas · Navega con teclado o toque
          </p>
        </footer>
      </div>
    </main>
  );
}
