import { useEffect, useRef, useState } from 'react';

/**
 * ParticleHeading
 * Asli heading (H1) ke har character ki exact position naap kar, blue particles
 * usi shape me gather karte hain. Gather complete hote hi asli text (apne original
 * colours / gradient ke saath) fade-in hota hai aur particles fade-out.
 * Text DOM me hamesha rehta hai -> SEO + screen readers safe.
 */

const TAU = Math.PI * 2;
const FADES = 8;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);
const NOSCRIPT_CSS = '.particle-heading__text{opacity:1!important}';

export default function ParticleHeading({
  as: Tag = 'h1',
  children,
  className = '',
  style,
  particleColor = '#3b82f6', // sirf blue particles
  particleSize = 2,
  density = 3,               // chhota = zyada particles
  scatter = 190,
  gatherDuration = 2300,     // gather time (ms)
  stagger = 420,
  revealDuration = 700,      // particles -> asli text crossfade (ms)
  glow = true
}) {
  const wrapRef = useRef(null);
  const textRef = useRef(null);
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const heading = textRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !heading || !canvas || !ctx) {
      setRevealed(true);
      return undefined;
    }

    let alive = true;
    let raf = 0;
    let start = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    const pad = Math.ceil(scatter + 40);
    const buckets = Array.from({ length: FADES }, () => []);

    const reveal = () => {
      if (!alive) return;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      setRevealed(true);
    };

    // Reduced motion -> seedha text dikhao
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return undefined;
    }

    // Safety net: kuch bhi gadbad ho to text kabhi hidden na rahe
    const safetyTimer = window.setTimeout(reveal, stagger + gatherDuration + 2500);

    const measure = () => {
      const box = heading.getBoundingClientRect();
      const wrapBox = wrap.getBoundingClientRect();
      width = Math.ceil(box.width) + pad * 2;
      height = Math.ceil(box.height) + pad * 2;
      const originX = box.left - pad;
      const originY = box.top - pad;

      canvas.style.left = `${box.left - wrapBox.left - pad}px`;
      canvas.style.top = `${box.top - wrapBox.top - pad}px`;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const o = off.getContext('2d', { willReadFrequently: true });
      if (!o) return [];
      o.fillStyle = '#ffffff';
      o.textBaseline = 'alphabetic';

      // Har character ki exact screen position (wrapping, <br>, gradient span sab handle)
      const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let node;
      while ((node = walker.nextNode())) {
        const el = node.parentElement;
        if (!el) continue;
        const cs = window.getComputedStyle(el);
        o.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const m = o.measureText('Hg');
        const size = parseFloat(cs.fontSize) || 32;
        const asc = m.fontBoundingBoxAscent ?? size * 0.8;
        const desc = m.fontBoundingBoxDescent ?? size * 0.2;
        const text = node.textContent || '';

        for (let i = 0; i < text.length; i++) {
          if (/\s/.test(text[i])) continue;
          range.setStart(node, i);
          range.setEnd(node, i + 1);
          const r = range.getClientRects()[0];
          if (!r || !r.width) continue;
          const baseline = r.top - originY + (r.height - (asc + desc)) / 2 + asc;
          o.fillText(text[i], r.left - originX, baseline);
        }
      }

      const data = o.getImageData(0, 0, width, height).data;
      const step = Math.max(2, Math.floor(density));
      const pts = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          if (data[(y * width + x) * 4 + 3] > 110) pts.push(x, y);
        }
      }

      const count = pts.length / 2;
      const stride = Math.max(1, Math.ceil(count / 4500));
      const list = [];
      for (let i = 0, n = 0; i < count; i += stride, n++) {
        const tx = pts[i * 2];
        const ty = pts[i * 2 + 1];
        const seed = ((n * 9301 + 49297) % 233280) / 233280;
        const depth = 0.45 + (((n * 233 + 97) % 1000) / 1000) * 0.9;
        const angle = seed * TAU;
        const dist = scatter * (0.35 + depth * 0.75);
        list.push({
          tx,
          ty,
          sx: tx + Math.cos(angle) * dist + (seed - 0.5) * scatter * 0.45,
          sy: ty + Math.sin(angle) * dist + (depth - 0.9) * scatter * 0.45,
          x: 0,
          y: 0,
          delay: seed * stagger
        });
      }
      return list;
    };

    const size = Math.max(0.6, particleSize);
    const drawGroup = group => {
      ctx.beginPath();
      for (const p of group) {
        if (size <= 2.1) {
          ctx.rect(p.x - size / 2, p.y - size / 2, size, size);
        } else {
          ctx.moveTo(p.x + size / 2, p.y);
          ctx.arc(p.x, p.y, size / 2, 0, TAU);
        }
      }
      ctx.fill();
    };

    const draw = now => {
      raf = 0;
      if (!alive) return;
      const t = now - start;
      let done = true;
      for (const b of buckets) b.length = 0;

      for (const p of particles) {
        const local = clamp((t - p.delay) / gatherDuration, 0, 1);
        if (local < 1) done = false;
        const e = easeOutCubic(local);
        p.x = p.sx + (p.tx - p.sx) * e;
        p.y = p.sy + (p.ty - p.sy) * e;
        buckets[Math.round(local * (FADES - 1))].push(p);
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = particleColor;
      for (let f = 0; f < FADES; f++) {
        if (!buckets[f].length) continue;
        ctx.globalAlpha = 0.25 + (0.75 * f) / (FADES - 1);
        drawGroup(buckets[f]);
      }
      ctx.globalAlpha = 1;

      if (done) {
        reveal(); // last frame canvas par rehta hai, CSS se fade-out hota hai
        return;
      }
      raf = requestAnimationFrame(draw);
    };

    // Animation ke beech window resize ho to seedha text dikha do
    const onResize = () => reveal();
    window.addEventListener('resize', onResize);

    (async () => {
      try {
        if ('fonts' in document) {
          const cs = window.getComputedStyle(heading);
          await document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`);
          await document.fonts.ready;
        }
      } catch {}
      if (!alive) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      particles = measure();
      if (!particles.length) {
        reveal();
        return;
      }
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      start = performance.now();
      raf = requestAnimationFrame(draw);
    })();

    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      window.clearTimeout(safetyTimer);
      window.removeEventListener('resize', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={wrapRef} className="particle-heading relative">
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NOSCRIPT_CSS }} />
      </noscript>

      <Tag
        ref={textRef}
        className={`particle-heading__text ${className}`.trim()}
        style={{
          ...style,
          opacity: revealed ? 1 : 0,
          transition: `opacity ${revealDuration}ms ease`
        }}
      >
        {children}
      </Tag>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          left: 0,
          top: 0,
          opacity: revealed ? 0 : 1,
          transition: `opacity ${revealDuration}ms ease`,
          filter: glow ? `drop-shadow(0 0 4px ${particleColor})` : undefined
        }}
      />
    </div>
  );
}