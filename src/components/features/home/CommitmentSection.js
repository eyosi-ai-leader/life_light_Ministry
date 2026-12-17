"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { commitmentImages, commitmentSeconds } from "@/data/commitment";
import "./CommitmentSection.css";

// Quote over a photo slideshow. Changes by itself, pauses while the mouse is over it.
export default function CommitmentSection() {
  const [{ index, prev }, setSlide] = useState({ index: 0, prev: null });
  const [hover, setHover] = useState(false);
  const total = commitmentImages.length;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hover || reduce || total < 2) return;
    const timer = setInterval(() => {
      setSlide((s) => ({ index: (s.index + 1) % total, prev: s.index }));
    }, commitmentSeconds * 1000);
    return () => clearInterval(timer);
  }, [hover, total]);

  return (
    <section
      className="cmt"
      style={{ "--cmt-dur": `${commitmentSeconds}s` }}
      aria-label="Our commitment"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {commitmentImages.map((src, i) => (
        <div key={src} className={`cmt-photo${i === index ? " on" : ""}${i === prev ? " was" : ""}`}>
          <Image src={src} alt="" fill sizes="100vw" />
        </div>
      ))}

      <div className="w cmt-body">
        <p className="cmt-quote">Reaching the hard to reach with the love of Christ.</p>
        <span className="cmt-label">Our commitment</span>
      </div>
    </section>
  );
}