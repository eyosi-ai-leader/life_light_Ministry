"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { spotlight } from "@/lib/utils";
import { resourceCards } from "@/data/resources";
import "./Focus.css"; // same drop-down styles as "What we do, with the church"

const clamp = (n) => Math.min(1, Math.max(0, n));

export default function ResourcesSection() {
  const ref = useRef(null);

  useEffect(() => {
    const update = () => {
      const section = ref.current;
      if (!section) return;
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // starts as the section comes into view, ends before it unpins
      const p = clamp((vh * 0.6 - r.top) / (r.height - vh * 0.6));
      section.querySelectorAll(".drop").forEach((card, i) => {
        const local = clamp((p * 1.2 - i * 0.16) / 0.3);
        card.style.setProperty("--p", 1 - Math.pow(1 - local, 3));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="focus" ref={ref}>
      <div className="focus-stage">
        <div className="w stack" style={{ gap: 24 }}>
          <h2>Free tools for the harvest.</h2>
          <div className="bento">
            {resourceCards.map((r) => {
              // r.style looks like "o s4": a color tone plus a width (s2, s3 or s4)
              const parts = r.style.split(" ");
              const span = parts.find((s) => /^s\d$/.test(s)) || "s3";
              const tone = parts.filter((s) => s !== span).join(" ");
              return (
                <div key={r.title} className={`drop ${span}`}>
                  <Link href="/resources" className={`t ${tone}`.trim()} onPointerMove={spotlight}>
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                    <span className="tag">Explore</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}