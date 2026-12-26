import { useEffect, useRef, useState } from "react";

const IMAGES = [1, 2, 3, 4, 5];

export function Stage({ i, children }) {
  return (
    <div className={`stage ${i % 2 ? "flip" : ""}`}>
      <div className="stage-content">{children}</div>
      <div className="stage-slot" data-slot={i} />
    </div>
  );
}

export default function Traveler() {
  const box = useRef(null);
  const [img, setImg] = useState(0);

  useEffect(() => {
    let frame;
    const update = () => {
      const r = [...document.querySelectorAll("[data-slot]")].map((el) => {
        const b = el.getBoundingClientRect();
        return { x: b.left + scrollX, y: b.top + scrollY, w: b.width, h: b.height };
      });
      if (!r.length) return;
      const mid = r.map((s) => s.y + s.h / 2);
      const focus = scrollY + innerHeight / 2;
      let i = 0;
      while (i < r.length - 2 && focus > mid[i + 1]) i++;
      const a = r[i], b = r[i + 1] || a;
      const p = (focus - mid[i]) / (mid[i + 1] - mid[i] || 1);
      let t = Math.min(1, Math.max(0, (p - 0.2) / 0.6));
      t = t * t * (3 - 2 * t);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) t = Math.round(t);
      const mix = (k) => a[k] + (b[k] - a[k]) * t;
      const arc = Math.sin(Math.PI * t);
      const dir = i % 2 ? -1 : 1;
      Object.assign(box.current.style, {
        width: `${mix("w")}px`,
        height: `${mix("h")}px`,
        transform: `translate(${mix("x") + arc * 60 * dir}px, ${mix("y")}px) rotate(${arc * 8 * dir}deg) scale(${1 - arc * 0.25})`,
        borderRadius: `${32 + arc * 140}px`,
      });
      setImg(t > 0.5 ? i + 1 : i);
    };
    const request = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    addEventListener("scroll", request, { passive: true });
    const ro = new ResizeObserver(request);
    ro.observe(document.body);
    request();
    return () => {
      removeEventListener("scroll", request);
      ro.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={box} className="traveler" aria-hidden="true">
      {IMAGES.map((n, k) => (
        <img key={n} alt="" src={`${import.meta.env.BASE_URL}story/p${n}.png`} className={k === img ? "on" : ""} />
      ))}
    </div>
  );
}