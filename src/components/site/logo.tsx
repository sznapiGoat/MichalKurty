/**
 * Pipe elbow mark. Same geometry as the Figma source file and app/icon.svg:
 * one 90 degree bend of copper pipe, the shape the whole site is built on.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 512 512"
      fill="none"
      aria-hidden
      className={className}
      focusable="false"
    >
      <path
        d="M 114 166 L 306 166 C 336.93 166 362 191.07 362 222 L 362 382"
        stroke="currentColor"
        strokeWidth="72"
      />
    </svg>
  );
}
