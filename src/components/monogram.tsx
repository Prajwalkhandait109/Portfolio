/**
 * PK monogram. The letterforms are Instrument Sans Bold converted to outlines,
 * so the mark matches the site typography without depending on a font load.
 * src/app/icon.svg is the same drawing; change both together.
 */
export const MONOGRAM_PATH =
  "M7.43 22.12L4.81 22.12L4.81 9.88L10.63 9.88Q11.99 9.88 12.97 10.36Q13.94 10.83 14.48 11.68Q15.01 12.53 15.01 13.67Q15.01 14.81 14.47 15.68Q13.93 16.54 12.95 17.03Q11.97 17.51 10.63 17.51L7.43 17.51L7.43 22.12ZM7.43 11.89L7.43 15.51L10.49 15.51Q11.39 15.51 11.89 15.01Q12.40 14.50 12.40 13.69Q12.40 12.87 11.89 12.38Q11.39 11.89 10.49 11.89L7.43 11.89ZM18.69 22.12L16.07 22.12L16.07 9.88L18.69 9.88L18.69 14.88L23.36 9.88L26.85 9.88L21.03 15.76L27.19 22.12L23.63 22.12L18.69 16.71L18.69 22.12Z";

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="9" fill="var(--color-accent-strong)" />
      <rect x="1" y="1" width="30" height="28" rx="8" fill="var(--color-accent)" />
      <path d="M8 5h8" stroke="#9bbcff" strokeWidth="1.5" strokeLinecap="round" />
      <path d={MONOGRAM_PATH} fill="var(--color-raised)" />
    </svg>
  );
}
