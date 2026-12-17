"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { spotlight } from "@/lib/utils";
import "./Focus.css";

const tiles = [
  { href: "/about", tone: "o", span: "s4", title: "Our vision", text: "To see the lives of Muslim Unreached People Groups (MUPGs) in the Horn of Africa transformed by the Gospel of Jesus Christ.", tag: "Read more" },
  { href: "/resources", tone: "", span: "s2", title: "Train leaders", text: "In DMM principles, through mentoring Levels 1 to 3.", tag: "See training" },
  { href: "/resources", tone: "", span: "s2", title: "Mentor workers", text: "Coaching gospel workers as they engage a people group.", tag: "See training" },
  { href: "/about", tone: "n", span: "s2", title: "Partner with churches", text: "Working alongside like-minded churches and ministries.", tag: "Why we exist" },
  { href: "/peoples", tone: "y", span: "s2", title: "Reach the unreached", text: "Seven focus peoples, one by one, in prayer and in practice.", tag: "Meet the peoples" },
];

const clamp = (n) => Math.min(1, Math.max(0, n));

export default function FocusSection() {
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
    <section className="focus leaf" ref={ref}>
      <div className="focus-stage">
        <div className="w stack" style={{ gap: 24 }}>
          <h2>What we do, with the church.</h2>
          <div className="bento">
            {tiles.map((t) => (
              <div key={t.title} className={`drop ${t.span}`}>
                <Link href={t.href} className={`t ${t.tone}`} onPointerMove={spotlight}>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <span className="tag">{t.tag}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}