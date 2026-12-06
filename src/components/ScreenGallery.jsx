'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screenFilters, screens, screenSize } from '@/data/content';

/**
 * Horizontal strip of real player screenshots: filter chips, an endless slow
 * auto-scroll (pauses on hover, touch, focus, lightbox, off-screen, and never
 * runs with reduced motion), arrows, a pause button and a lightbox with
 * arrow keys and Esc.
 */
export default function ScreenGallery() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const dialogRef = useRef(null);
  const railRef = useRef(null);
  const holdRef = useRef({ hover: false, touch: false, focus: false, visible: true });

  const items = filter === 'all' ? screens : screens.filter((s) => s.cat === filter);
  const count = items.length;
  const current = items[index] || items[0];
  const loopable = count > 3;

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    const io = new IntersectionObserver(([e]) => { holdRef.current.visible = e.isIntersecting; }, { threshold: 0.05 });
    io.observe(rail);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (railRef.current) railRef.current.scrollLeft = 0;
  }, [filter]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || !playing || reduced || !loopable) return undefined;
    let raf = 0;
    let last = performance.now();
    let pos = rail.scrollLeft;
    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const h = holdRef.current;
      if (!open && h.visible && !h.touch && !h.focus) {
        const speed = h.hover ? 12 : 45;
        if (Math.abs(pos - rail.scrollLeft) > 3) pos = rail.scrollLeft;
        pos += speed * dt;
        const half = rail.scrollWidth / 2;
        if (pos >= half) pos -= half;
        rail.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, reduced, loopable, open, filter]);

  const show = (i) => {
    setIndex(i);
    setOpen(true);
  };

  const nudge = (dir) => {
    const rail = railRef.current;
    if (rail) rail.scrollBy({ left: dir * 320, behavior: reduced ? 'auto' : 'smooth' });
  };

  const hold = (k, v) => () => { holdRef.current[k] = v; };
  const cards = loopable ? [...items, ...items] : items;

  return (
    <div className="mosaic">
      <div className="mosaic__filters" role="group" aria-label="Filter screenshots">
        {screenFilters.map((f) => {
          const n = f.id === 'all' ? screens.length : screens.filter((s) => s.cat === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              className={`chip${filter === f.id ? ' chip--active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); setIndex(0); }}
            >
              {f.label} <span className="chip__count">{n}</span>
            </button>
          );
        })}
        <span className="rail-tools">
          <button type="button" className="rail-btn" onClick={() => nudge(-1)} aria-label="Scroll screenshots left"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
          <button type="button" className="rail-btn" onClick={() => nudge(1)} aria-label="Scroll screenshots right"><Icon name="arrow" /></button>
          {!reduced && loopable && (
            <button type="button" className="rail-btn rail-btn--text" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>
              {playing ? 'Pause' : 'Play'}
            </button>
          )}
        </span>
      </div>

      <ul
        className="shots-rail"
        ref={railRef}
        key={filter}
        aria-label="Player screenshots"
        onMouseEnter={hold('hover', true)}
        onMouseLeave={hold('hover', false)}
        onTouchStart={hold('touch', true)}
        onTouchEnd={() => { setTimeout(() => { holdRef.current.touch = false; }, 2500); }}
        onFocus={hold('focus', true)}
        onBlur={hold('focus', false)}
      >
        {cards.map((s, k) => {
          const i = k % count;
          const dup = k >= count;
          const [w, h] = screenSize(s.image);
          return (
            <li key={`${s.id}-${k}`} className="shot" aria-hidden={dup ? 'true' : undefined}>
              <button type="button" onClick={() => show(i)} tabIndex={dup ? -1 : 0} aria-label={`Preview screenshot: ${s.title}`}>
                <span className="shot__media">
                  <Image
                    src={s.image}
                    alt={dup ? '' : `DigitaLizard player screenshot: ${s.title}`}
                    width={w}
                    height={h}
                    sizes="320px"
                    loading={k < 3 ? 'eager' : 'lazy'}
                    unoptimized
                  />
                  <span className="shot__tag"><span className="live-dot" aria-hidden="true" /> {s.tag}</span>
                </span>
                <span className="shot__title">{s.title}</span>
                <span className="shot__cta">Click to preview →</span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot preview'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`DigitaLizard player screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Close preview"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Previous screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Next screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
