const INK = '#0F0F0E'

const ILLUSTRATIONS = {
  education: (
    <>
      {/* Offset shadow */}
      <g transform="translate(3.5, 3.5)" fill={INK}>
        <polygon points="28,11 52,22 28,33 4,22" />
        <path d="M13,26 v12 c0,4 7,7 15,7 s15-3 15-7 v-12 l-15,7 z" />
      </g>
      {/* Main mortarboard */}
      <path
        d="M13,26 v12 c0,4 7,7 15,7 s15-3 15-7 v-12 l-15,7 z"
        fill="#6D86EE"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <polygon
        points="28,11 52,22 28,33 4,22"
        fill="#8EA4F8"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="28" cy="22" r="2.2" fill={INK} />
      <path d="M46,24.8 v11" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="46" cy="37.5" r="2.5" fill="#D6FF2B" stroke={INK} strokeWidth="1.75" />
    </>
  ),

  publication: (
    <>
      {/* Offset shadow */}
      <rect x="12.5" y="10.5" width="38" height="42" rx="6" fill={INK} />
      {/* Document body */}
      <rect
        x="9"
        y="7"
        width="38"
        height="42"
        rx="6"
        fill="#2BA196"
        stroke={INK}
        strokeWidth="2"
      />
      {/* Inner sheet header strip */}
      <path
        d="M15,15 h26"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Abstract image / formula block */}
      <rect
        x="15"
        y="21"
        width="26"
        height="11"
        rx="2"
        fill="#7AD0C7"
        stroke={INK}
        strokeWidth="1.75"
        strokeDasharray="3 2"
      />
      <circle cx="22" cy="26.5" r="2.2" fill={INK} />
      <path
        d="M27,29 l4,-5 l4,5"
        fill="none"
        stroke={INK}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lines */}
      <path d="M15,37.5 h26" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M15,43 h16" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </>
  ),

  certifications: (
    <>
      {/* Offset shadow */}
      <g transform="translate(3.5, 3.5)" fill={INK}>
        <path d="M21,34 l-3,17 l10,-5 l10,5 l-3,-17 z" />
        <circle cx="28" cy="23" r="15" />
      </g>
      {/* Ribbons */}
      <path
        d="M21,34 l-3,17 l10,-5 l10,5 l-3,-17 z"
        fill="#BFE620"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Medal circle */}
      <circle cx="28" cy="23" r="15" fill="#D6FF2B" stroke={INK} strokeWidth="2" />
      <circle
        cx="28"
        cy="23"
        r="10.5"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        strokeDasharray="3 2.5"
      />
      {/* Checkmark */}
      <path
        d="M22.5,23.2 l3.8,3.8 l7.2,-7.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),

  lab: (
    <>
      {/* Offset shadow */}
      <rect x="9.5" y="13.5" width="44" height="34" rx="7" fill={INK} />
      {/* Window */}
      <rect
        x="6"
        y="10"
        width="44"
        height="34"
        rx="7"
        fill="#EC6090"
        stroke={INK}
        strokeWidth="2"
      />
      {/* Top bar */}
      <path d="M6,19 h44" stroke={INK} strokeWidth="2" />
      <circle cx="12.5" cy="14.5" r="1.4" fill={INK} />
      <circle cx="17.5" cy="14.5" r="1.4" fill={INK} />
      <circle cx="22.5" cy="14.5" r="1.4" fill={INK} />
      {/* Code brackets */}
      <path
        d="M20.5,26 l-5.5,5.5 l5.5,5.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5,26 l5.5,5.5 l-5.5,5.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30,24.5 l-4,14"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </>
  ),

  rag: (
    <>
      {/* Offset shadow */}
      <rect x="9.5" y="12.5" width="44" height="36" rx="7" fill={INK} />
      {/* Outer window */}
      <rect
        x="6"
        y="9"
        width="44"
        height="36"
        rx="7"
        fill="#8EA4F8"
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M6,17.5 h44" stroke={INK} strokeWidth="2" />
      <circle cx="12" cy="13.2" r="1.3" fill={INK} />
      <circle cx="16.5" cy="13.2" r="1.3" fill={INK} />
      <circle cx="21" cy="13.2" r="1.3" fill={INK} />
      {/* Dashed wireframe inner frame */}
      <rect
        x="11.5"
        y="22.5"
        width="16"
        height="16.5"
        rx="2"
        fill="none"
        stroke={INK}
        strokeWidth="1.6"
        strokeDasharray="3 2"
      />
      {/* Mountain/retrieval picture card */}
      <rect
        x="22"
        y="24.5"
        width="22"
        height="14.5"
        rx="2"
        fill="#A9BBFA"
        stroke={INK}
        strokeWidth="1.75"
      />
      <circle cx="38.5" cy="29" r="1.8" fill="none" stroke={INK} strokeWidth="1.5" />
      <path
        d="M23.5,38.5 l6.5,-8 l4.5,5 l3,-3.5 l5,6.5"
        fill="none"
        stroke={INK}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),

  triage: (
    <>
      {/* Offset shadow */}
      <g transform="translate(3.5, 3.5)" fill={INK}>
        <circle cx="29" cy="29" r="18" />
        <path d="M7,25 h9 l3,4 l-3,4 h-9 l3,-4 z" />
      </g>
      {/* Concentric target */}
      <circle cx="29" cy="29" r="18" fill="#2BA196" stroke={INK} strokeWidth="2" />
      <circle cx="29" cy="29" r="12.5" fill="#248E84" stroke={INK} strokeWidth="1.8" />
      <circle cx="29" cy="29" r="7" fill="#5BC1B7" stroke={INK} strokeWidth="1.8" />
      {/* Arrow */}
      <path
        d="M7,25 h6 l2.5,4 l-2.5,4 h-6 l2.5,-4 z"
        fill="#2BA196"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13,29 h16" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M25,25.5 l4.5,3.5 l-4.5,3.5"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),

  api: (
    <>
      {/* Offset shadow */}
      <circle cx="31.5" cy="31.5" r="19" fill={INK} />
      {/* Outer badge */}
      <circle cx="28" cy="28" r="19" fill="#D6FF2B" stroke={INK} strokeWidth="2" />
      <circle
        cx="28"
        cy="28"
        r="14"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeDasharray="3.5 2.5"
      />
      {/* Lightning bolt */}
      <path
        d="M30,14 l-9,15 h7 l-2,15 l11,-17 h-7.5 z"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </>
  ),

  architecture: (
    <>
      {/* Offset shadow */}
      <polygon
        points="31.5,11.5 48.5,21 48.5,40 31.5,49.5 14.5,40 14.5,21"
        fill={INK}
      />
      {/* Outer hexagon */}
      <polygon
        points="28,8 45,17.5 45,36.5 28,46 11,36.5 11,17.5"
        fill="#EC6090"
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Inner hexagon */}
      <polygon
        points="28,16 37.5,21.5 37.5,32.5 28,38 18.5,32.5 18.5,21.5"
        fill="#F489AE"
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Port spokes */}
      <path
        d="M28,8 v8 M45,17.5 l-7.5,4 M45,36.5 l-7.5,-4 M28,46 v-8 M11,36.5 l7.5,-4 M11,17.5 l7.5,4"
        stroke={INK}
        strokeWidth="1.6"
      />
      <circle cx="28" cy="27" r="3" fill={INK} />
    </>
  ),

  forecast: (
    <>
      {/* Offset shadow */}
      <rect x="10.5" y="12.5" width="42" height="36" rx="7" fill={INK} />
      {/* Card frame */}
      <rect
        x="7"
        y="9"
        width="42"
        height="36"
        rx="7"
        fill="#8EA4F8"
        stroke={INK}
        strokeWidth="2"
      />
      {/* Bars */}
      <rect x="14" y="29" width="6" height="10" rx="1" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      <rect x="24" y="23" width="6" height="16" rx="1" fill="#D6FF2B" stroke={INK} strokeWidth="1.6" />
      <rect x="34" y="16" width="6" height="23" rx="1" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
      {/* Trendline */}
      <path
        d="M14,25 l12,-7 l13,-4"
        fill="none"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="39" cy="14" r="2.2" fill={INK} />
    </>
  ),

  optimist: (
    <>
      {/* Offset shadow */}
      <circle cx="26.5" cy="26.5" r="16" fill={INK} />
      {/* Circle */}
      <circle cx="23.5" cy="23.5" r="16" fill="#D6FF2B" stroke={INK} strokeWidth="2" />
      <path
        d="M23.5,14 v5 M23.5,28 v5 M14,23.5 h5 M28,23.5 h5 M17,17 l3.5,3.5 M26.5,26.5 l3.5,3.5 M30,17 l-3.5,3.5 M20.5,26.5 l-3.5,3.5"
        stroke={INK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="23.5" cy="23.5" r="3.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
    </>
  ),

  critic: (
    <>
      {/* Offset shadow */}
      <circle cx="26.5" cy="26.5" r="16" fill={INK} />
      {/* Circle */}
      <circle cx="23.5" cy="23.5" r="16" fill="#EC6090" stroke={INK} strokeWidth="2" />
      <circle cx="23.5" cy="23.5" r="11" fill="none" stroke={INK} strokeWidth="1.6" />
      {/* Stylized cross / scrutiny mark */}
      <path
        d="M18.5,18.5 l10,10 M28.5,18.5 l-10,10"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </>
  ),

  judge: (
    <>
      {/* Offset shadow */}
      <circle cx="26.5" cy="26.5" r="16" fill={INK} />
      {/* Circle */}
      <circle cx="23.5" cy="23.5" r="16" fill="#2BA196" stroke={INK} strokeWidth="2" />
      <circle cx="23.5" cy="23.5" r="10.5" fill="#5BC1B7" stroke={INK} strokeWidth="1.8" />
      <path
        d="M18.5,23.8 l3.5,3.5 l6.8,-7.2"
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
}

const SIZES = {
  sm: { box: 44, viewBox: '0 0 52 52' },
  md: { box: 56, viewBox: '0 0 60 60' },
  lg: { box: 64, viewBox: '0 0 60 60' },
}

const CardIllustration = ({ name, size = 'md', className = '' }) => {
  const artwork = ILLUSTRATIONS[name]
  if (!artwork) return null
  const { box, viewBox } = SIZES[size] || SIZES.md

  return (
    <svg
      width={box}
      height={box}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 block ${className}`}
    >
      {artwork}
    </svg>
  )
}

export default CardIllustration
