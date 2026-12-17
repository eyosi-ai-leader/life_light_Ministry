"use client";

import { useEffect, useRef, useState } from "react";
import "./StepsSection.css";

const steps = [
  { title: "Engage", text: "Choose a people group and go to them with the love of Christ." },
  { title: "Train", text: "Equip local leaders in DMM principles." },
  { title: "Mentor", text: "Walk with workers through Levels 1 to 3." },
  { title: "Multiply", text: "Let disciples reach neighboring groups." },
];

export default function StepsSection() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const vh = window.innerHeight;
      const r = ref.current.getBoundingClientRect();
      setProgress(Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.5))));
    };
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="sec">
      <div className="w stack" style={{ gap: 56 }}>
        <h2 style={{ maxWidth: "16ch" }}>How a movement begins.</h2>
        <div className="steps" ref={ref} style={{ "--p": progress }}>
          {steps.map((s, i) => (
            <div key={s.title} className={progress * 4 > i ? "on" : ""}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}