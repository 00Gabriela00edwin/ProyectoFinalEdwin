// Monograma A&G vectorial: nítido a cualquier tamaño (reemplaza al PNG en el menú)
const Monogram = ({ className }) => (
  <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="monogram-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6e3a1" />
        <stop offset=".5" stopColor="#d4af37" />
        <stop offset="1" stopColor="#9a7420" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="31" fill="#0c0a08" />
    <circle cx="32" cy="32" r="28.5" fill="none" stroke="url(#monogram-gold)" strokeWidth="2" />
    <path d="M47 9 L31 34" stroke="#d9d9de" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <path d="M47 9 Q50.5 6.5 53 9" stroke="url(#monogram-gold)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <text
      x="32"
      y="44"
      textAnchor="middle"
      fontFamily="'Cormorant Garamond', Georgia, serif"
      fontWeight="700"
      fontSize="22"
      fill="url(#monogram-gold)"
      stroke="#0c0a08"
      strokeWidth=".8"
      paintOrder="stroke"
    >
      A&amp;G
    </text>
  </svg>
);

export default Monogram;
