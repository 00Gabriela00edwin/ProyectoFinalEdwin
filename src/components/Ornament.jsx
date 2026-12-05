// Divisor de filigrana: líneas finas con rombo central
const Ornament = ({ className = "" }) => (
  <svg className={`ornament ${className}`} viewBox="0 0 240 24" aria-hidden="true">
    <defs>
      <linearGradient id="orn-gold" x1="0" x2="1">
        <stop offset="0" stopColor="#d4af37" stopOpacity="0" />
        <stop offset="0.5" stopColor="#f6e3a1" />
        <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M0 12H96M144 12H240" stroke="url(#orn-gold)" strokeWidth="1" />
    <path d="M96 12c8 0 8-7 16-7M144 12c-8 0-8-7-16-7M96 12c8 0 8 7 16 7M144 12c-8 0-8 7-16 7" fill="none" stroke="#d4af37" strokeWidth="1" strokeLinecap="round" />
    <path d="M120 3l9 9-9 9-9-9z" fill="none" stroke="#f6e3a1" strokeWidth="1.2" />
    <circle cx="120" cy="12" r="2.2" fill="#f6e3a1" />
  </svg>
);

export default Ornament;
