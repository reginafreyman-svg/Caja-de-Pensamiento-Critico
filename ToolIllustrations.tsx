import type { HerramientaId } from '../data/herramientas';

interface ToolIllustrationProps {
  id: HerramientaId;
  className?: string;
  /** Usado en la ficha de la lámpara cuando la persona pulsa «Encender la lámpara». */
  isLit?: boolean;
}

/**
 * Ilustraciones editoriales vectoriales para los once objetos de la caja.
 * Paleta cálida de tinta (#261E18), latón (#C89A40), madera (#7C5438) y papel (#F7F0E2).
 */
export function ToolIllustration({
  id,
  className = 'w-24 h-24',
  isLit = false,
}: ToolIllustrationProps) {
  switch (id) {
    case 'lentes':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          {/* Sombra suave en el compartimento */}
          <ellipse cx="90" cy="112" rx="64" ry="10" fill="#2A1D14" fillOpacity="0.12" />
          {/* Varillas posteriores */}
          <path
            d="M32 62 L52 38 C55 34 61 34 64 38"
            fill="none"
            stroke="#3B2A1E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M148 62 L128 38 C125 34 119 34 116 38"
            fill="none"
            stroke="#3B2A1E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {/* Puente de latón */}
          <path
            d="M78 68 Q90 58 102 68"
            fill="none"
            stroke="#B48232"
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* Aro izquierdo */}
          <circle cx="56" cy="74" r="26" fill="#DCE6EC" fillOpacity="0.58" />
          <circle cx="56" cy="74" r="26" fill="none" stroke="#261E18" strokeWidth="5.5" />
          <circle cx="56" cy="74" r="22" fill="none" stroke="#C89A40" strokeWidth="2" />
          {/* Aro derecho */}
          <circle cx="124" cy="74" r="26" fill="#DCE6EC" fillOpacity="0.58" />
          <circle cx="124" cy="74" r="26" fill="none" stroke="#261E18" strokeWidth="5.5" />
          <circle cx="124" cy="74" r="22" fill="none" stroke="#C89A40" strokeWidth="2" />
          {/* Bisagras laterales */}
          <rect x="24" y="68" width="8" height="7" rx="2" fill="#C89A40" stroke="#261E18" strokeWidth="2" />
          <rect x="148" y="68" width="8" height="7" rx="2" fill="#C89A40" stroke="#261E18" strokeWidth="2" />
          {/* Destellos editoriales sobre los cristales */}
          <path
            d="M42 63 L54 53 M45 71 L63 56"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <path
            d="M110 63 L122 53 M113 71 L131 56"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Líneas sutiles de enfoque */}
          <path
            d="M47 85 Q56 91 66 85 M114 85 Q124 91 134 85"
            fill="none"
            stroke="#2E4E6E"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />
        </svg>
      );

    case 'regla':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="92" cy="112" rx="66" ry="9" fill="#2A1D14" fillOpacity="0.12" />
          <g transform="rotate(-16 90 70)">
            {/* Cuerpo de madera de la regla */}
            <rect
              x="18"
              y="50"
              width="144"
              height="38"
              rx="4"
              fill="#DFB678"
              stroke="#261E18"
              strokeWidth="3.5"
            />
            {/* Bisel superior de latón */}
            <rect
              x="20"
              y="52"
              width="140"
              height="8"
              fill="#C89A40"
              fillOpacity="0.45"
            />
            {/* Veta sutil de madera */}
            <path
              d="M28 77 Q75 72 146 79"
              fill="none"
              stroke="#8F5D34"
              strokeWidth="1.4"
              strokeOpacity="0.4"
            />
            {/* Marcas de medición */}
            {Array.from({ length: 13 }).map((_, idx) => {
              const x = 28 + idx * 10.5;
              const isMajor = idx % 3 === 0;
              return (
                <line
                  key={idx}
                  x1={x}
                  y1="50"
                  x2={x}
                  y2={isMajor ? 68 : 61}
                  stroke="#261E18"
                  strokeWidth={isMajor ? 2.4 : 1.5}
                  strokeLinecap="round"
                />
              );
            })}
            {/* Puntos extremos A (dato) y B (conclusión) */}
            <circle cx="30" cy="78" r="3.2" fill="#2E4E6E" />
            <circle cx="150" cy="78" r="3.2" fill="#9E3B2E" />
            <line
              x1="36"
              y1="78"
              x2="144"
              y2="78"
              stroke="#261E18"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />
            {/* Ojal de latón para colgar */}
            <circle cx="154" cy="69" r="3.5" fill="#F7F0E2" stroke="#261E18" strokeWidth="2" />
          </g>
        </svg>
      );

    case 'lampara':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <defs>
            <radialGradient id="lamp-glow" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#FFE99A" stopOpacity={isLit ? '0.95' : '0'} />
              <stop offset="55%" stopColor="#F5B942" stopOpacity={isLit ? '0.45' : '0'} />
              <stop offset="100%" stopColor="#F5B942" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Halo luminoso cuando se enciende */}
          {isLit && (
            <>
              <circle cx="90" cy="64" r="64" fill="url(#lamp-glow)" />
              <path
                d="M90 36 L90 12 M62 42 L44 26 M118 42 L136 26 M52 64 L26 64 M128 64 L154 64"
                stroke="#D98A1C"
                strokeWidth="3"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
            </>
          )}
          <ellipse cx="90" cy="124" rx="42" ry="8" fill="#2A1D14" fillOpacity="0.14" />
          {/* Asa superior de alambre */}
          <path
            d="M72 34 C72 16 108 16 108 34"
            fill="none"
            stroke="#261E18"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Sombrero de latón */}
          <path
            d="M62 40 Q90 25 118 40 L112 46 L68 46 Z"
            fill="#C89A40"
            stroke="#261E18"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cristal de la lámpara */}
          <path
            d="M66 46 C55 60 55 84 68 94 L112 94 C125 84 125 60 114 46 Z"
            fill={isLit ? '#FFF4C2' : '#EFE7D6'}
            stroke="#261E18"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Varillas protectoras */}
          <path
            d="M68 46 C58 62 58 82 69 94 M112 46 C122 62 122 82 111 94"
            fill="none"
            stroke="#543B27"
            strokeWidth="2.4"
          />
          {/* Mecha y flama / filamento */}
          <rect x="85" y="79" width="10" height="15" rx="1.5" fill="#8D642B" stroke="#261E18" strokeWidth="2" />
          <path
            d="M90 54 C97 64 97 75 90 79 C83 75 83 64 90 54 Z"
            fill={isLit ? '#F59E0B' : '#D5C7B2'}
            stroke="#261E18"
            strokeWidth="2"
          />
          {isLit && (
            <path
              d="M90 61 C93 66 93 73 90 76 C87 73 87 66 90 61 Z"
              fill="#FFFBEB"
            />
          )}
          {/* Base del tanque */}
          <path
            d="M60 94 L120 94 L126 116 C126 120 54 120 54 116 Z"
            fill="#9E3B2E"
            stroke="#261E18"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect x="74" y="101" width="32" height="7" rx="2" fill="#C89A40" stroke="#261E18" strokeWidth="2" />
        </svg>
      );

    case 'lupa':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="86" cy="116" rx="52" ry="9" fill="#2A1D14" fillOpacity="0.13" />
          <g transform="rotate(-12 90 66)">
            {/* Mango de madera torneado */}
            <path
              d="M104 82 L144 116 C149 120 143 128 137 123 L96 89 Z"
              fill="#7A4E32"
              stroke="#261E18"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            {/* Virola de latón */}
            <rect
              x="95"
              y="76"
              width="14"
              height="11"
              rx="2"
              transform="rotate(40 102 81)"
              fill="#C89A40"
              stroke="#261E18"
              strokeWidth="2.5"
            />
            {/* Marco circular de latón y tinta */}
            <circle cx="72" cy="58" r="34" fill="#DCE6EC" fillOpacity="0.65" stroke="#261E18" strokeWidth="5.5" />
            <circle cx="72" cy="58" r="28" fill="none" stroke="#C89A40" strokeWidth="2.4" />
            {/* Letras chiquitas ampliadas en el cristal */}
            <path
              d="M54 53 H86 M52 62 H79 M57 71 H83"
              stroke="#2E4E6E"
              strokeWidth="3"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
            {/* Reflejo curvo */}
            <path
              d="M51 42 A24 24 0 0 1 73 34"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeOpacity="0.9"
            />
          </g>
        </svg>
      );

    case 'espejo':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="90" cy="122" rx="44" ry="8" fill="#2A1D14" fillOpacity="0.13" />
          {/* Mango de madera y latón */}
          <path
            d="M84 89 L96 89 L98 118 C98 122 82 122 82 118 Z"
            fill="#7A4E32"
            stroke="#261E18"
            strokeWidth="3"
          />
          <rect x="81" y="84" width="18" height="7" rx="2" fill="#C89A40" stroke="#261E18" strokeWidth="2.2" />
          {/* Marco ovalado ornamentado */}
          <ellipse
            cx="90"
            cy="52"
            rx="34"
            ry="39"
            fill="#C89A40"
            stroke="#261E18"
            strokeWidth="3.4"
          />
          {/* Superficie reflejante */}
          <ellipse
            cx="90"
            cy="52"
            rx="26"
            ry="31"
            fill="#E3ECF0"
            stroke="#261E18"
            strokeWidth="2.2"
          />
          {/* Reflejo diagonal + silueta sutil de mirada */}
          <path
            d="M72 36 L86 24 M70 50 L102 26 M78 68 L108 44"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.88"
          />
          <circle cx="90" cy="49" r="9" fill="none" stroke="#2E4E6E" strokeWidth="2" strokeOpacity="0.45" />
          <path
            d="M76 72 C78 61 102 61 104 72"
            fill="none"
            stroke="#2E4E6E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.45"
          />
        </svg>
      );

    case 'desarmador':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="90" cy="116" rx="64" ry="8" fill="#2A1D14" fillOpacity="0.12" />
          <g transform="rotate(-24 90 70)">
            {/* Mango estriado */}
            <rect
              x="22"
              y="54"
              width="58"
              height="30"
              rx="11"
              fill="#9E3B2E"
              stroke="#261E18"
              strokeWidth="3.4"
            />
            {/* Ranuras del mango */}
            <line x1="33" y1="62" x2="70" y2="62" stroke="#5A1C15" strokeWidth="3" strokeLinecap="round" />
            <line x1="33" y1="69" x2="70" y2="69" stroke="#5A1C15" strokeWidth="3" strokeLinecap="round" />
            <line x1="33" y1="76" x2="70" y2="76" stroke="#5A1C15" strokeWidth="3" strokeLinecap="round" />
            {/* Collarín metálico */}
            <rect x="78" y="59" width="12" height="20" rx="2" fill="#C89A40" stroke="#261E18" strokeWidth="2.8" />
            {/* Vástago de acero */}
            <rect x="90" y="65" width="52" height="8" fill="#CBD5DC" stroke="#261E18" strokeWidth="2.8" />
            {/* Punta plana */}
            <path
              d="M142 64 L158 66 L158 72 L142 74 Z"
              fill="#94A3B8"
              stroke="#261E18"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
          </g>
          {/* Pequeño tornillo suelto ilustrando piezas separadas */}
          <g transform="translate(126, 86)">
            <circle cx="10" cy="10" r="8" fill="#C89A40" stroke="#261E18" strokeWidth="2.2" />
            <line x1="6" y1="7" x2="14" y2="13" stroke="#261E18" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'nivel':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="90" cy="112" rx="68" ry="9" fill="#2A1D14" fillOpacity="0.13" />
          {/* Barra principal de madera y latón */}
          <rect
            x="20"
            y="52"
            width="140"
            height="36"
            rx="5"
            fill="#C98A3C"
            stroke="#261E18"
            strokeWidth="3.5"
          />
          {/* Remates laterales de latón */}
          <rect x="20" y="52" width="14" height="36" rx="3" fill="#7A4E32" stroke="#261E18" strokeWidth="3" />
          <rect x="146" y="52" width="14" height="36" rx="3" fill="#7A4E32" stroke="#261E18" strokeWidth="3" />
          {/* Ventana central de la burbuja */}
          <rect
            x="64"
            y="57"
            width="52"
            height="26"
            rx="12"
            fill="#D9E8CB"
            stroke="#261E18"
            strokeWidth="2.8"
          />
          {/* Líneas de calibración */}
          <line x1="81" y1="58" x2="81" y2="82" stroke="#261E18" strokeWidth="2" />
          <line x1="99" y1="58" x2="99" y2="82" stroke="#261E18" strokeWidth="2" />
          {/* Burbuja centrada */}
          <ellipse
            cx="90"
            cy="70"
            rx="7"
            ry="8"
            fill="#FAFDF4"
            stroke="#436652"
            strokeWidth="2"
          />
          <circle cx="88" cy="67" r="2" fill="#FFFFFF" />
          {/* Tornillos decorativos */}
          <circle cx="46" cy="70" r="3" fill="#261E18" />
          <circle cx="134" cy="70" r="3" fill="#261E18" />
        </svg>
      );

    case 'carrete':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="88" cy="118" rx="54" ry="8" fill="#2A1D14" fillOpacity="0.13" />
          {/* Hilo suelto que sale hacia la fuente */}
          <path
            d="M114 82 C136 86 138 106 154 102 C164 99 162 84 152 86"
            fill="none"
            stroke="#9E3B2E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="152" cy="86" r="3.5" fill="#9E3B2E" stroke="#261E18" strokeWidth="1.5" />
          {/* Cuerpo enrollado de hilo */}
          <rect
            x="56"
            y="42"
            width="60"
            height="62"
            rx="4"
            fill="#A64435"
            stroke="#261E18"
            strokeWidth="3.2"
          />
          {/* Hebras horizontales del hilo */}
          {Array.from({ length: 8 }).map((_, idx) => (
            <line
              key={idx}
              x1="58"
              y1={49 + idx * 7}
              x2="114"
              y2={49 + idx * 7}
              stroke="#6F2318"
              strokeWidth="1.7"
              strokeOpacity="0.55"
            />
          ))}
          {/* Brillo vertical sobre el hilo */}
          <rect x="66" y="44" width="9" height="58" fill="#FFFFFF" fillOpacity="0.16" />
          {/* Tapa superior e inferior de madera */}
          <ellipse cx="86" cy="39" rx="38" ry="11" fill="#D5A66B" stroke="#261E18" strokeWidth="3.2" />
          <ellipse cx="86" cy="39" rx="10" ry="3.8" fill="#3B2A1E" />
          <path
            d="M48 104 C48 113 124 113 124 104 L124 98 C124 106 48 106 48 98 Z"
            fill="#B7834B"
            stroke="#261E18"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'bisagra':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="90" cy="116" rx="58" ry="8" fill="#2A1D14" fillOpacity="0.13" />
          {/* Hoja izquierda */}
          <path
            d="M34 36 L83 36 L83 102 L34 102 C31 102 29 100 29 97 L29 41 C29 38 31 36 34 36 Z"
            fill="#C89A40"
            stroke="#261E18"
            strokeWidth="3.2"
          />
          {/* Hoja derecha ligeramente abierta */}
          <path
            d="M97 36 L146 30 C149 30 151 32 151 35 L151 95 C151 98 149 100 146 100 L97 102 Z"
            fill="#DFB662"
            stroke="#261E18"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Perno central articulado */}
          <rect x="83" y="26" width="14" height="84" rx="6" fill="#9E7427" stroke="#261E18" strokeWidth="3.2" />
          <line x1="83" y1="48" x2="97" y2="48" stroke="#261E18" strokeWidth="2.4" />
          <line x1="83" y1="69" x2="97" y2="69" stroke="#261E18" strokeWidth="2.4" />
          <line x1="83" y1="90" x2="97" y2="90" stroke="#261E18" strokeWidth="2.4" />
          {/* Orificios avellanados con tornillos */}
          {[
            [49, 51],
            [49, 86],
            [67, 69],
            [132, 48],
            [132, 83],
            [114, 66],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="5.5" fill="#F7F0E2" stroke="#261E18" strokeWidth="2" />
              <line x1={cx - 3} y1={cy - 2} x2={cx + 3} y2={cy + 2} stroke="#261E18" strokeWidth="1.6" />
            </g>
          ))}
        </svg>
      );

    case 'reloj':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="90" cy="122" rx="44" ry="7" fill="#2A1D14" fillOpacity="0.14" />
          {/* Columnas laterales de latón */}
          <line x1="56" y1="28" x2="56" y2="112" stroke="#B48232" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="124" y1="28" x2="124" y2="112" stroke="#B48232" strokeWidth="4.5" strokeLinecap="round" />
          {/* Ampolla de vidrio */}
          <path
            d="M64 30 H116 C116 52 96 63 92 70 C96 77 116 88 116 110 H64 C64 88 84 77 88 70 C84 63 64 52 64 30 Z"
            fill="#E9F0F2"
            stroke="#261E18"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Arena superior */}
          <path
            d="M72 48 H108 C104 56 95 62 90 66 C85 62 76 56 72 48 Z"
            fill="#D89A48"
          />
          {/* Hilo de arena cayendo */}
          <line x1="90" y1="68" x2="90" y2="95" stroke="#D89A48" strokeWidth="2.5" strokeDasharray="3 2" />
          {/* Arena inferior */}
          <path
            d="M70 110 C75 96 86 92 90 92 C94 92 105 96 110 110 Z"
            fill="#D89A48"
          />
          {/* Tapas de madera oscura */}
          <rect x="48" y="21" width="84" height="10" rx="3" fill="#6F4A30" stroke="#261E18" strokeWidth="3" />
          <rect x="48" y="109" width="84" height="10" rx="3" fill="#6F4A30" stroke="#261E18" strokeWidth="3" />
          {/* Brillo del cristal */}
          <path d="M71 36 C71 45 76 52 81 57" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'brujula':
      return (
        <svg viewBox="0 0 180 140" className={className} aria-hidden="true">
          <ellipse cx="90" cy="122" rx="46" ry="7" fill="#2A1D14" fillOpacity="0.14" />
          {/* Argolla superior */}
          <circle cx="90" cy="21" r="8" fill="none" stroke="#B48232" strokeWidth="4" />
          <circle cx="90" cy="21" r="8" fill="none" stroke="#261E18" strokeWidth="1.5" />
          {/* Caja circular de latón */}
          <circle cx="90" cy="73" r="46" fill="#C89A40" stroke="#261E18" strokeWidth="3.4" />
          <circle cx="90" cy="73" r="38" fill="#FAF4E6" stroke="#261E18" strokeWidth="2.2" />
          {/* Marcas cardinales */}
          <text x="90" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2E4E6E">
            N
          </text>
          <text x="90" y="105" textAnchor="middle" fontSize="9" fontWeight="600" fill="#786A5B">
            S
          </text>
          <text x="61" y="76" textAnchor="middle" fontSize="9" fontWeight="600" fill="#9E3B2E">
            O
          </text>
          <text x="119" y="76" textAnchor="middle" fontSize="9" fontWeight="600" fill="#A6741D">
            E
          </text>
          {/* Aguja orientada al norte */}
          <polygon points="90,48 96,73 84,73" fill="#9E3B2E" stroke="#261E18" strokeWidth="1.6" strokeLinejoin="round" />
          <polygon points="90,98 96,73 84,73" fill="#475569" stroke="#261E18" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Eje central */}
          <circle cx="90" cy="73" r="5.5" fill="#C89A40" stroke="#261E18" strokeWidth="2" />
        </svg>
      );
  }
}
