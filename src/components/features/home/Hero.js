"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { heroSlides } from "@/data/hero";
import { peoples } from "@/data/peoples";
import "./Hero.css";

export default function Hero() {
  const [{ index, prev }, setSlide] = useState({ index: 0, prev: null });
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[index];

  const show = (next) =>
    setSlide((s) => (next === s.index ? s : { index: next, prev: s.index }));

  return (
    <>
      <section className={`lux${paused ? " paused" : ""}`} aria-label="Highlights">
        {heroSlides.map((s, i) => (
          <div key={s.image} className={`lux-photo${i === index ? " on" : ""}${i === prev ? " was" : ""}`}>
            <Image src={s.image} alt="" fill sizes="100vw" priority={i === 0} />
          </div>
        ))}

        <div className="w lux-body">
          <div className="lux-text" key={index}>
            <h1>
              {slide.title.split(" ").map((word, i) => (
                <span key={i} style={{ animationDelay: `${0.3 + i * 0.09}s` }}>
                  {word}{" "}
                </span>
              ))}
            </h1>
            <p>{slide.text}</p>
            <Button href={slide.href}>{slide.button}</Button>
          </div>

          <div className="lux-nav">
            {heroSlides.map((s, i) => (
              <button key={s.image} type="button" aria-current={i === index} onClick={() => show(i)}>
                <i onAnimationEnd={i === index ? () => show((i + 1) % heroSlides.length) : undefined} />
                {s.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="lux-pause"
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? "▶" : "❚❚"}
          </button>
        </div>
      </section>

      <div className="tick" aria-hidden="true">
        <div>
          {Array.from({ length: 4 }).flatMap((_, round) =>
            peoples.map((p) => <span key={`${round}-${p.name}`}>{p.name}</span>)
          )}
        </div>
      </div>
    </>
  );
}