type LogoProps = {
  className?: string;
  compact?: boolean;
  priority?: boolean;
};

export function BrandLogo({ className = "", compact = false, priority = false }: LogoProps) {
  if (!compact) {
    return (
      <span className={`brand-logo brand-logo-full ${className}`.trim()}>
        <img
          className="brand-logo-image"
          src="/brand/t-ramos-logo-primary.png"
          width="1254"
          height="1254"
          alt="T-RAMOS DEV — Criar, Desenvolver, Evoluir"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
        />
      </span>
    );
  }

  return (
    <span className={`brand-logo brand-logo-compact ${className}`.trim()}>
      <svg className="brand-symbol" viewBox="0 0 48 48" role="img" aria-label="Símbolo TR">
        <rect className="brand-symbol-frame" x="1" y="1" width="46" height="46" rx="11" fill="none" strokeWidth="2" />
        <path className="brand-symbol-mark" d="M9 14h19M18.5 14v21M28 35V14h7a6 6 0 0 1 0 12h-7m6 0 7 9" fill="none" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
