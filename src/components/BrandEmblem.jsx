export function BrandEmblem({ size = 56, className = '', animated = false, light = false }) {
  const strokeColor = light ? '#ffffff' : '#0d0c0b';
  const accentColor = light ? '#ffffff' : '#c10a10';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M 16 0 C 24.837 0 32 11.64 32 26 C 32 40.36 24.837 52 16 52 C 7.163 52 0 40.36 0 26 C 0 11.64 7.163 0 16 0 Z"
        transform="translate(8 6)"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-1' : undefined}
      />
      <path
        d="M 16 0 C 24.837 0 32 11.64 32 26 C 32 40.36 24.837 52 16 52 C 7.163 52 0 40.36 0 26 C 0 11.64 7.163 0 16 0 Z"
        transform="translate(24 6)"
        stroke={accentColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-2' : undefined}
      />
      <path
        d="M 4 8 L 0 6 L 4 4 L 6 0 L 8 4 L 12 6 L 8 8 L 6 12 Z"
        transform="translate(2 24)"
        stroke={accentColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={animated ? accentColor : 'none'}
        className={animated ? 'emblem-sparkle' : undefined}
      />
    </svg>
  );
}
