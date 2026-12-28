export function BrandEmblem({ size = 56, className = '', animated = false, light = false }) {
  const strokeColor = light ? '#ffffff' : '#0d0c0b';
  const accentColor = light ? '#ffffff' : '#c10a10';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`brand-crest-svg ${className}`.trim()}
      aria-hidden="true"
    >
      {/* Artisan Oven Arch */}
      <path
        d="M 14 48 A 23 23 0 1 1 50 48"
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-1' : undefined}
      />
      <path
        d="M 18 48 L 46 48"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.45"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-1' : undefined}
      />

      {/* Sculpted Center Croissant */}
      <path
        d="M 25 34 C 27 25, 37 25, 39 34 C 37 40, 27 40, 25 34 Z"
        stroke={accentColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-2' : undefined}
      />
      <path
        d="M 25 33 C 19 32, 14 37, 15 43 C 19 45, 24 42, 27 38"
        stroke={accentColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-2' : undefined}
      />
      <path
        d="M 39 33 C 45 32, 50 37, 49 43 C 45 45, 40 42, 37 38"
        stroke={accentColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-2' : undefined}
      />
      <path
        d="M 21 34 C 20 38, 21 41, 22 42 M 43 34 C 44 38, 43 41, 42 42"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength={animated ? '1' : undefined}
        className={animated ? 'emblem-draw-3' : undefined}
      />

      {/* Warm Oven Steam & Baker's Sparkle */}
      <path
        d="M 26 23 C 24.5 20.5, 27.5 18.5, 26 16 M 38 23 C 36.5 20.5, 39.5 18.5, 38 16"
        stroke={strokeColor}
        strokeWidth="1.6"
        strokeLinecap="round"
        pathLength={animated ? '1' : undefined}
        className={`crest-steam ${animated ? 'emblem-draw-3' : ''}`.trim()}
      />
      <path
        d="M 32 14.5 L 33.2 17.6 L 36.3 18.8 L 33.2 20 L 32 23.1 L 30.8 20 L 27.7 18.8 L 30.8 17.6 Z"
        fill={accentColor}
        className={animated ? 'emblem-sparkle' : undefined}
      />
    </svg>
  );
}
