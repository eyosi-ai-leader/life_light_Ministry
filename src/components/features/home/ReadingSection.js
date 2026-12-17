"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import "./ReadingSection.css";

const READING_TEXT =
  "We *train* *leaders*, *mentor* *workers* and *mobilize* *outreach*, so that disciple making movements can begin and spread to neighboring peoples.";

// Splits the sentence into words. Words wrapped in *stars* turn gold.
function parseWords(text) {
  return text.split(" ").flatMap((w, i) => {
    const m = /^\*(.+?)\*(.*)$/.exec(w);
    if (!m) return [{ id: `${i}`, text: w, key: false, space: true }];
    const out = [{ id: `${i}a`, text: m[1], key: true, space: !m[2] }];
    if (m[2]) out.push({ id: `${i}b`, text: m[2], key: false, space: true });
    return out;
  });
}

const words = parseWords(READING_TEXT);

export default function ReadingSection() {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      if (!ref.current) return;
      const vh = window.innerHeight;
      const r = ref.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      setLit(reduce ? words.length : Math.round(Math.min(1, p * 1.2) * words.length));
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
    <section className="rdsec dark" ref={ref}>
      <div className="rdin">
        <div className="w stack" style={{ gap: 36 }}>
          <p className="big rd">
            {words.map((w, i) => (
              <span key={w.id} className={`${w.key ? "k " : ""}${i < lit ? "on" : ""}`.trim()}>
                {w.text}
                {w.space ? " " : ""}
              </span>
            ))}
          </p>
          <Button href="/about" style={{ alignSelf: "flex-start" }}>
            Our vision and mission
          </Button>
        </div>
      </div>
    </section>
  );
}