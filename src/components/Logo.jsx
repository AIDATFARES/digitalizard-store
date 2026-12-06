'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const D_CELLS = ['11110', '10001', '10001', '10001', '11110'];
const shade = (c) => (c / 4 < 0.5 ? '#34d399' : c / 4 < 0.9 ? '#4cc9b4' : '#60a5fa');

/** Pixel "D" mark (same drawing as public/brand/digitalizard-mark.svg, built by scripts/generate-assets.mjs). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="dz-logo__mark">
      <rect width="64" height="64" rx="16" fill="#0d1424" />
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15.25" fill="none" stroke="#2a3b5c" strokeWidth="1.5" />
      {D_CELLS.map((row, r) =>
        [...row].map((v, c) =>
          v === '1' ? <rect key={`${r}-${c}`} x={7 + c * 11} y={7 + r * 11} width="8" height="8" rx="2" fill={shade(c)} /> : null,
        ),
      )}
      <rect x="59" y="18" width="3" height="3" rx="1" fill="#60a5fa" fillOpacity="0.7" />
      <rect x="59" y="40" width="3" height="3" rx="1" fill="#60a5fa" fillOpacity="0.45" />
    </svg>
  );
}

/** DigitaLizard logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="dz-logo" aria-label="DigitaLizard — home" onClick={onClick}>
      <LogoMark />
      <span className="dz-logo__text">
        <span className="dz-logo__name">Digita<b>L</b>izard</span>
      </span>
    </Link>
  );
}
