export function BrandLogoIcon({ className = 'h-6 w-6' }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#logitrackGrad)" />
      <path
        d="M9 22.5H20.5V12.5H11.5C10.12 12.5 9 13.62 9 15V22.5Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 15.5H24.6L27 18.7V22.5H20.5V15.5Z"
        stroke="white"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="13" cy="24.5" r="2.2" fill="#0F172A" stroke="white" strokeWidth="1.6" />
      <circle cx="24" cy="24.5" r="2.2" fill="#0F172A" stroke="white" strokeWidth="1.6" />
      <path
        d="M11 9.5C15.5 7 21.5 7 26 10.5"
        stroke="#A5F3FC"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="2.5 2.5"
      />
      <circle cx="26.5" cy="10.8" r="1.8" fill="#34D399" />
      <defs>
        <linearGradient id="logitrackGrad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CargoCategoryIcon({ category, className = 'h-4 w-4' }) {
  switch (category) {
    case 'Elektronik':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="currentColor" opacity="0.25" stroke="currentColor" strokeWidth="1.4" />
          <path d="M9 2.5V6M15 2.5V6M9 18V21.5M15 18V21.5M2.5 9H6M2.5 15H6M18 9H21.5M18 15H21.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'Gıda & Soğuk Zincir':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 2.5V21.5M3.8 7.25L20.2 16.75M20.2 7.25L3.8 16.75" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9.5 4.5L12 6.8L14.5 4.5M9.5 19.5L12 17.2L14.5 19.5M4.8 10.5L7.6 9.5L6.8 6.6M19.2 13.5L16.4 14.5L17.2 17.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Tekstil':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M7.5 4.5L10 6.2C11.2 7 12.8 7 14 6.2L16.5 4.5L20.5 7.5L18.5 11L16.8 10.2V19.5H7.2V10.2L5.5 11L3.5 7.5L7.5 4.5Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'Medikal':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="6" width="17" height="14" rx="3" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.7" />
          <path d="M9 6V4.5C9 3.67 9.67 3 10.5 3H13.5C14.33 3 15 3.67 15 4.5V6" stroke="currentColor" strokeWidth="1.7" />
          <path d="M12 10V16M9 13H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function StatusCustomIcon({ status, className = 'h-4 w-4' }) {
  if (status === 'preparing') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <rect x="3.5" y="7" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 7V5.5C8 4.4 8.9 3.5 10 3.5H14C15.1 3.5 16 4.4 16 5.5V7" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8.5 13.5H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (status === 'in_transit') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M3 6.5H14.5V16.5H3V6.5Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M14.5 9.5H18.5L21 12.5V16.5H14.5V9.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="7" cy="17.5" r="2" fill="currentColor" />
        <circle cx="17.5" cy="17.5" r="2" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 12.3L10.8 14.6L15.8 9.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
