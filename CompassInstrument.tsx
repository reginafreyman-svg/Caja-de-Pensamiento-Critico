import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import type { ConfiguracionBrujula } from '../data/herramientas';

interface CompassInstrumentProps {
  config: ConfiguracionBrujula;
}

/**
 * Instrumento especial de la «Brújula del juicio crítico».
 * - Frente: «Razones y evidencia» al norte, «Satanizar» a la izquierda,
 *   «Glorificar» a la derecha y «Juicio crítico» en el eje que sostiene la aguja.
 * - Al abrirse, la aguja oscila hasta orientarse hacia el norte.
 * - Un botón permite girar la brújula 180° para leer la pregunta grabada en el reverso.
 */
export function CompassInstrument({ config }: CompassInstrumentProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="perspective-1000 w-full max-w-[340px] sm:max-w-[360px]">
        <div
          className={`compass-flip-inner relative w-full aspect-square ${
            isFlipped ? 'is-flipped' : ''
          }`}
        >
          {/* CARA FRONTAL: Carátula interactiva con aguja animada al Norte */}
          <div
            className="compass-face absolute inset-0 flex items-center justify-center"
            aria-hidden={isFlipped}
          >
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full drop-shadow-[0_14px_24px_rgba(34,21,12,0.22)]"
              role="img"
              aria-label={`Brújula orientada al norte hacia ${config.norte}, con ${config.izquierda} a la izquierda, ${config.derecha} a la derecha y ${config.ejeCentral} en el eje central`}
            >
              {/* Argolla superior de latón */}
              <circle cx="150" cy="18" r="11" fill="none" stroke="#B68734" strokeWidth="6" />
              <circle cx="150" cy="18" r="11" fill="none" stroke="#261E18" strokeWidth="1.8" />
              <rect
                x="141"
                y="26"
                width="18"
                height="9"
                rx="3"
                fill="#C89A40"
                stroke="#261E18"
                strokeWidth="2"
              />

              {/* Bisel exterior de latón */}
              <circle cx="150" cy="158" r="126" fill="#C6983F" stroke="#261E18" strokeWidth="3.5" />
              <circle cx="150" cy="158" r="116" fill="#9E7328" stroke="#261E18" strokeWidth="1.8" />
              {/* Carátula de papel pergamino */}
              <circle cx="150" cy="158" r="108" fill="#FAF4E6" stroke="#261E18" strokeWidth="2.4" />
              <circle
                cx="150"
                cy="158"
                r="98"
                fill="none"
                stroke="#B89B72"
                strokeWidth="1"
                strokeDasharray="3 4"
              />

              {/* Marcas de grados en el borde */}
              {Array.from({ length: 36 }).map((_, idx) => {
                const angle = (idx * 10 * Math.PI) / 180;
                const isMajor = idx % 9 === 0;
                const rOuter = 107;
                const rInner = isMajor ? 97 : 102;
                return (
                  <line
                    key={idx}
                    x1={150 + rInner * Math.sin(angle)}
                    y1={158 - rInner * Math.cos(angle)}
                    x2={150 + rOuter * Math.sin(angle)}
                    y2={158 - rOuter * Math.cos(angle)}
                    stroke={isMajor ? '#261E18' : '#7B6956'}
                    strokeWidth={isMajor ? 2.2 : 1.1}
                  />
                );
              })}

              {/* Arcos sutiles en extremos Izquierda (Satanizar) y Derecha (Glorificar) */}
              <path
                d="M 52 128 A 102 102 0 0 0 52 188"
                fill="none"
                stroke="#9E3B2E"
                strokeWidth="3.5"
                strokeOpacity="0.35"
                strokeLinecap="round"
              />
              <path
                d="M 248 128 A 102 102 0 0 1 248 188"
                fill="none"
                stroke="#B7791F"
                strokeWidth="3.5"
                strokeOpacity="0.4"
                strokeLinecap="round"
              />

              {/* NORTE: Razones y evidencia */}
              <polygon points="150,57 155,68 145,68" fill="#1E3A5F" />
              <text
                x="150"
                y="82"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="#1E3A5F"
                className="font-sans"
              >
                {config.norte}
              </text>

              {/* IZQUIERDA (Oeste): Satanizar */}
              <text
                x="56"
                y="162"
                textAnchor="start"
                fontSize="11.5"
                fontWeight="700"
                fill="#8E2D24"
                className="font-sans"
              >
                {config.izquierda}
              </text>

              {/* DERECHA (Este): Glorificar */}
              <text
                x="244"
                y="162"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="700"
                fill="#8B5A12"
                className="font-sans"
              >
                {config.derecha}
              </text>

              {/* Aguja animada hacia el Norte (transform-origin centrado en 150, 158) */}
              <g className="animate-compass-needle">
                {/* Mitad norte de la aguja */}
                <polygon
                  points="150,90 156,158 144,158"
                  fill="#1E3A5F"
                  stroke="#261E18"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Mitad sur de la aguja */}
                <polygon
                  points="150,226 156,158 144,158"
                  fill="#D6CFC2"
                  stroke="#261E18"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </g>

              {/* EJE CENTRAL QUE SOSTIENE LA AGUJA: Juicio crítico */}
              <circle cx="150" cy="158" r="27" fill="#C89A40" stroke="#261E18" strokeWidth="2.4" />
              <circle cx="150" cy="158" r="22.5" fill="#FAF4E6" stroke="#7A5A21" strokeWidth="1.2" />
              <text
                x="150"
                y="155"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fill="#1F1A16"
                className="font-serif"
              >
                Juicio
              </text>
              <text
                x="150"
                y="167"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="700"
                fill="#1F1A16"
                className="font-serif"
              >
                crítico
              </text>
            </svg>
          </div>

          {/* CARA TRASERA (REVERSO): Latón grabado con la pregunta especial */}
          <div
            className="compass-face compass-face-back absolute inset-0 flex items-center justify-center"
            aria-hidden={!isFlipped}
          >
            <div className="relative w-[92%] h-[92%] mt-[4%] rounded-full bg-gradient-to-br from-[#D7AE5A] via-[#BA8C37] to-[#8F6722] border-[3.5px] border-[#261E18] shadow-[0_14px_24px_rgba(34,21,12,0.25),inset_0_2px_10px_rgba(255,246,214,0.45)] flex items-center justify-center p-7 sm:p-9 text-center">
              <div className="w-full h-full rounded-full border border-[#3E2B14]/45 flex flex-col items-center justify-center px-4 sm:px-6 bg-[#B98934]/20 shadow-[inset_0_1px_6px_rgba(38,24,10,0.22)]">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#3A2711] mb-2">
                  Grabado en el reverso
                </span>
                <p className="font-serif text-base sm:text-lg leading-snug font-semibold text-[#1F150B] text-balance">
                  «{config.preguntaReverso}»
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setIsFlipped((prev) => !prev)}
        aria-pressed={isFlipped}
        className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#8E6932]/55 bg-[#FBF6EC] px-4 py-2 text-sm font-semibold text-[#3C2915] shadow-xs transition-colors hover:bg-[#F1E6D2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
      >
        <RotateCw className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{isFlipped ? config.botonGirarReverso : config.botonGirarFrente}</span>
      </button>
    </div>
  );
}
