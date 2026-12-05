// Sello circular con texto que gira lentamente
const Seal = ({ className = "" }) => (
  <svg className={`seal ${className}`} viewBox="0 0 200 200" role="img" aria-label="Sello: hecho a mano, pieza única">
    <defs>
      <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
      <linearGradient id="seal-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e3a1" />
        <stop offset="0.5" stopColor="#d4af37" />
        <stop offset="1" stopColor="#9a7420" />
      </linearGradient>
    </defs>
    <circle cx="100" cy="100" r="97" fill="#0c0a08" stroke="url(#seal-gold)" strokeWidth="2" />
    <circle cx="100" cy="100" r="62" fill="none" stroke="url(#seal-gold)" strokeWidth="1" strokeDasharray="2 4" />
    <g className="seal__text">
      <text fill="url(#seal-gold)" fontSize="14" letterSpacing="2.4" fontFamily="Manrope, sans-serif" fontWeight="700">
        <textPath href="#seal-circle" textLength="486" lengthAdjust="spacing">
          HECHO A MANO · PIEZA ÚNICA · ALPACA Y BRONCE ·
        </textPath>
      </text>
    </g>
    <path d="M100 66l9 25 25 9-25 9-9 25-9-25-25-9 25-9z" fill="url(#seal-gold)" />
  </svg>
);

export default Seal;
