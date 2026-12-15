interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-8 w-8' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect x="1" y="1" width="38" height="38" rx="9" fill="#0F172A" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="8.5" stroke="#1E293B" strokeWidth="1" />

      {/* Architectural D */}
      <path
        d="M9.5 10.5H13.6C16.9 10.5 19 13.1 19 18.5C19 23.9 16.9 26.5 13.6 26.5H9.5V10.5Z"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Architectural B */}
      <path
        d="M22.2 10.5H26.9C29.1 10.5 30.4 11.9 30.4 14.3C30.4 16.6 29.1 18.1 26.8 18.1H22.2M22.2 18.1H27.4C29.8 18.1 31.1 19.6 31.1 22.3C31.1 24.9 29.6 26.5 27.1 26.5H22.2V10.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ledger & automation sync bar */}
      <path d="M9.5 31.2H22.4" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M25.8 31.2H30.8" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
