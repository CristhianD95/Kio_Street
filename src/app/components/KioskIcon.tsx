export default function KioskIcon({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Base del kiosco */}
      <rect x="12" y="42" width="40" height="18" fill="currentColor" opacity="0.2" />

      {/* Estructura principal */}
      <path
        d="M16 24 L16 56 L48 56 L48 24 Z"
        fill="currentColor"
        opacity="0.3"
      />

      {/* Techo inclinado */}
      <path
        d="M10 24 L32 10 L54 24 Z"
        fill="currentColor"
      />

      {/* Ventana/mostrador */}
      <rect x="20" y="32" width="24" height="16" fill="white" opacity="0.4" rx="2" />

      {/* Detalle decorativo */}
      <circle cx="32" cy="18" r="2" fill="#FDB813" />
      <rect x="30" y="20" width="4" height="4" fill="#FDB813" opacity="0.6" />
    </svg>
  );
}
