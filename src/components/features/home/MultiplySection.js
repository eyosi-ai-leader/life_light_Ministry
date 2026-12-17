"use client";

import { useEffect, useRef, useState } from "react";
import "./MultiplySection.css";

const MAX = 8;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

const dots = Array.from({ length: 2 ** MAX - 1 }, (_, i) => {
  const radius = 14 * Math.sqrt(i);
  const generation = Math.floor(Math.log2(i + 1)) + 1;
  return {
    x: (Math.cos(i * GOLDEN_ANGLE) * radius).toFixed(2),
    y: (Math.sin(i * GOLDEN_ANGLE) * radius).toFixed(2),
    size: (8 - generation * 0.35).toFixed(2),
    generation,
    order: i + 1 - 2 ** (generation - 1),
  };
});

export default function MultiplySection() {
  const ref = useRef(null);
  const [generation, setGeneration] = useState(1);

  useEffect(() => {
    const update = () => {
      const section = ref.current;
      if (!section) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setGeneration(MAX);
        return;
      }
      const r = section.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight)));
      // full sun at 85% of the scroll, then a short pause to enjoy it
      setGeneration(1 + Math.floor(Math.min(1, p / 0.85) * (MAX - 1)));
    };
    const first = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const done = generation === MAX;

  return (
    <section className="bloom" ref={ref}>
      <div className="bloom-stage">
        <div className="w bloom-grid">
          <div className="stack">
            <h2>See how multiplication works.</h2>
            <p>In a disciple making movement, each disciple helps others follow Jesus.</p>
            <div className="bloom-count">
              <strong>{2 ** generation - 1}</strong>
              <span>disciples after {generation} {generation === 1 ? "generation" : "generations"}</span>
            </div>
            <p>{done ? "One light became many." : "Keep scrolling to watch it grow."}</p>
          </div>

          <div
            className={`bloom-sun${done ? " done" : ""}`}
            style={{ "--grow": generation / MAX }}
            aria-hidden="true"
          >
            <div className="bloom-glow" />
            <svg viewBox="-240 -240 480 480">
              {dots.map((d, i) => (
                <circle
                  key={i}
                  cx={d.x}
                  cy={d.y}
                  r={i === 0 ? 16 : d.size}
                  className={d.generation <= generation ? "lit" : ""}
                  style={{ transitionDelay: `${Math.min(d.order * 6, 500)}ms` }}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}