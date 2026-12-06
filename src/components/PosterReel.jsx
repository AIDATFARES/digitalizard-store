import Image from 'next/image';

const COUNT = 27;
const names = Array.from({ length: COUNT }, (_, i) => `/images/posters/dz-poster-${String(i + 1).padStart(2, '0')}.webp`);
const rowA = names.slice(0, 14);
const rowB = names.slice(14).concat(names.slice(0, 1));

/**
 * Two rows of small movie and series posters that drift sideways in opposite
 * directions. Pure CSS: pauses on hover, and stays still (scrollable) under
 * prefers-reduced-motion. Posters are decorative, so alt text is empty.
 */
export default function PosterReel() {
  return (
    <div className="reel" role="group" aria-label="A sample of film and series artwork from the on-demand library">
      {[rowA, rowB].map((row, r) => (
        <div className="reel__row" key={r}>
          <ul className={`reel__track${r === 1 ? ' reel__track--rev' : ''}`}>
            {[...row, ...row].map((src, i) => (
              <li key={`${src}-${i}`} aria-hidden={i >= row.length ? 'true' : undefined}>
                <Image src={src} alt="" width={360} height={540} sizes="120px" unoptimized />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
