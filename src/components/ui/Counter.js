"use client";

import { useEffect, useRef, useState } from "react";
import "./Counter.css";

export default function Counter({ to }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (reduce) {
          setValue(to);
          return;
        }
        const start = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - start) / 900);
          setValue(Math.round(to * k));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <h2 ref={ref} className="num">
      {value}
    </h2>
  );
}