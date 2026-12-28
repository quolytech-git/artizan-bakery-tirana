import { useId } from 'react';
import { BrandEmblem } from './BrandEmblem';
import './CreativeMicroUI.css';

export function RotatingStamp({ text, size = 112, light = false, className = '' }) {
  const rawId = useId();
  const pathId = `stamp-ring-${rawId.replace(/:/g, '')}`;
  const ink = light ? '#ffffff' : '#0d0c0b';

  return (
    <div
      className={`rotating-stamp ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="rotating-stamp-svg">
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill={ink}
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="2.2"
          style={{ textTransform: 'uppercase', fontFamily: 'var(--font-sans)' }}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="rotating-stamp-center">
        <BrandEmblem size={Math.round(size * 0.34)} light={light} />
      </div>
    </div>
  );
}
