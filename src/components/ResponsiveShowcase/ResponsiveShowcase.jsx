import { useEffect, useRef, useState } from "react";
import "./ResponsiveShowcase.css";

import bgImg from "./assets/background.webp";
import monitorImg from "./assets/monitor.webp";
import laptopImg from "./assets/laptop.webp";
import tabletImg from "./assets/tablet.webp";
import phoneImg from "./assets/phone.webp";
import barImg from "./assets/feature-bar.webp";

/*
  Stage = 1827 x 861 (same as your complete showcase image).
  Har item ki position PIXELS me hai (x, y, w) us stage ke hisaab se.
  Component khud ise % me convert karta hai, isliye har screen size pe scale hota hai.
  Position badalni ho to sirf yahan x / y / w change karo.

  from  = kis taraf se pop hoke aayega (px offset, stage units)
  delay = kab pop hoga (seconds)
*/
const STAGE = { w: 1827, h: 861 };

const ITEMS = [
  { id: "monitor", src: monitorImg, alt: "Weblaunch-Pro desktop mockup", x: 925, y: 92, w: 705, from: [0, 60], delay: 0.25, z: 1 },
  { id: "laptop", src: laptopImg, alt: "Weblaunch-Pro laptop mockup", x: 530, y: 385, w: 500, from: [-90, 30], delay: 0.6, z: 2 },
  { id: "tablet", src: tabletImg, alt: "Weblaunch-Pro tablet mockup", x: 1438, y: 298, w: 255, from: [90, 30], delay: 0.95, z: 3 },
  { id: "phone", src: phoneImg, alt: "Weblaunch-Pro mobile mockup", x: 1650, y: 405, w: 152, from: [90, 50], delay: 1.25, z: 4 },
  { id: "bar", src: barImg, alt: "One Website, All Devices, Better Experience, Business Growth", x: 872, y: 702, w: 780, from: [0, 50], delay: 1.65, z: 5 },
];

/* Handwritten labels + arrows (SVG coordinates = stage coordinates) */
const LABELS = [
  { text: "Desktop", tx: 822, ty: 224, path: "M868 196 C 875 168, 895 160, 913 156", head: "M898 148 L914 156 L901 168", delay: 0.7 },
  { text: "Laptop", tx: 670, ty: 292, path: "M726 298 C 740 308, 744 320, 746 332", head: "M736 322 L746 333 L752 318", delay: 1.0 },
  { text: "Tablet", tx: 1680, ty: 234, path: "M1672 240 C 1655 248, 1645 262, 1643 280", head: "M1642 266 L1643 281 L1656 272", delay: 1.4 },
  { text: "Mobile", tx: 1756, ty: 344, path: "M1768 352 C 1760 366, 1754 378, 1752 394", head: "M1751 380 L1752 395 L1764 386", delay: 1.7 },
];

// bare = true: background image nahi, aur stage left se CROP_X px kata hua (sirf devices + bar).
// Hero me text ke saath side-by-side lagane ke liye use hota hai.
const CROP_X = 520;

export default function ResponsiveShowcase({ leftContent = null, replayOnClick = true, bare = false }) {
  const offset = bare ? CROP_X : 0;
  const stageW = STAGE.w - offset;
  const rootRef = useRef(null);
  const [run, setRun] = useState(false);
  const [cycle, setCycle] = useState(0);

  // Section screen me aate hi animation start
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const replay = () => {
    if (!replayOnClick) return;
    setRun(false);
    requestAnimationFrame(() => {
      setCycle((c) => c + 1);
      setRun(true);
    });
  };

  const pct = (v, base) => `${(v / base) * 100}%`;

  return (
    <section
      ref={rootRef}
      className={`wls ${bare ? "wls--bare" : ""} ${run ? "wls--run" : ""}`}
      aria-label="Weblaunch-Pro responsive web design showcase"
    >
      <div className="wls__stage" style={{ aspectRatio: `${stageW} / ${STAGE.h}` }} key={cycle}>
        {!bare && <img className="wls__bg" src={bgImg} alt="" aria-hidden="true" />}

        {/* Left side khali: yahan heading / text / CTA daal sakte ho */}
        {leftContent && <div className="wls__left">{leftContent}</div>}

        <div
          className="wls__glow"
          aria-hidden="true"
          style={bare ? { left: pct(950 - offset, stageW), width: pct(840, stageW) } : undefined}
        />

        {ITEMS.map((it) => (
          <div
            key={it.id}
            className={`wls__item wls__item--${it.id}`}
            onClick={replay}
            style={{
              left: pct(it.x - offset, stageW),
              top: pct(it.y, STAGE.h),
              width: pct(it.w, stageW),
              zIndex: it.z,
              "--dx": `${(it.from[0] / it.w) * 100}%`,
              "--dy": `${(it.from[1] / it.w) * 100}%`,
              "--delay": `${it.delay}s`,
            }}
          >
            <img src={it.src} alt={it.alt} draggable="false" />
          </div>
        ))}

        <svg
          className="wls__labels"
          viewBox={`${offset} 0 ${stageW} ${STAGE.h}`}
          aria-hidden="true"
        >
          {LABELS.map((l) => (
            <g key={l.text} className="wls__label" style={{ "--delay": `${l.delay}s` }}>
              <text x={l.tx} y={l.ty}>{l.text}</text>
              <path className="wls__arrow" d={l.path} pathLength="1" />
              <path className="wls__arrow wls__arrow--head" d={l.head} pathLength="1" />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
