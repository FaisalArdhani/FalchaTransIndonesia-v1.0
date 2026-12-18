export function TermIcon({ type }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.8',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  return (
    <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" {...common}>
      {type === 'document' && (
        <>
          <path d="M8 4h11l5 5v19H8z" />
          <path d="M19 4v6h5M12 15h8M12 20h8" />
        </>
      )}
      {type === 'calendar' && (
        <>
          <rect x="5" y="7" width="22" height="20" rx="2" />
          <path d="M5 13h22M10 4v6M22 4v6M10 18h4M18 18h4" />
        </>
      )}
      {type === 'check' && (
        <>
          <circle cx="16" cy="16" r="12" />
          <path d="m10 16 4 4 8-9" />
        </>
      )}
    </svg>
  );
}
