type LogoProps = { compact?: boolean };

export function Logo({ compact = false }: LogoProps) {
  return (
    <span className="logo-mark" role={compact ? "img" : undefined} aria-label={compact ? "Rosiane Jorgeto" : undefined}>
      <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <path d="M12 47V17h16c10 0 16 5 16 14 0 7-4 12-11 14l13 8H32L21 45h-1v12h-8zm8-19h8c5 0 8-2 8-6s-3-6-8-6h-8v12z" fill="currentColor"/>
        <path d="M43 17h9v28c0 8-5 13-13 13h-4v-8h3c4 0 5-2 5-5V17z" fill="#FF6B35"/>
      </svg>
      {!compact && (
        <span className="logo-copy">
          <strong>Rosiane Jorgeto</strong>
          <small>Fisioterapia · Acupuntura</small>
        </span>
      )}
    </span>
  );
}
