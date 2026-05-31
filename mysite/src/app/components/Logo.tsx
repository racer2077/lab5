export function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      style={{ borderRadius: 8, flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="raGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="12" fill="url(#raGrad)" />
      {/* Корпус авто */}
      <path d="M10 38 L18 26 L46 26 L54 38 L54 50 C54 52 52 54 50 54 L14 54 C12 54 10 52 10 50 Z" fill="white" opacity="0.95" />
      {/* Крыша */}
      <path d="M20 26 L24 18 L40 18 L44 26 Z" fill="white" opacity="0.75" />
      {/* Лобовое стекло */}
      <path d="M22 26 L25 20 L39 20 L42 26 Z" fill="#93c5fd" opacity="0.6" />
      {/* Колёса */}
      <circle cx="20" cy="50" r="6" fill="#1c1917" />
      <circle cx="20" cy="50" r="3" fill="white" opacity="0.4" />
      <circle cx="44" cy="50" r="6" fill="#1c1917" />
      <circle cx="44" cy="50" r="3" fill="white" opacity="0.4" />
      {/* Фары */}
      <ellipse cx="13" cy="38" rx="3" ry="2" fill="#fef08a" opacity="0.9" />
      <ellipse cx="51" cy="38" rx="3" ry="2" fill="#fef08a" opacity="0.9" />
    </svg>
  );
}
