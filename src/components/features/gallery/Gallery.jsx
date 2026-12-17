"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Chips from "@/components/ui/Chips";
import "./Gallery.css";

// Photo gallery with category filter and a full-screen viewer.
// Viewer keys: Esc closes, left and right arrows move between photos.
export default function Gallery({ images }) {
  const categories = useMemo(() => ["All", ...new Set(images.map((i) => i.category))], [images]);
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState(null); // index inside `shown`, or null
  const closeRef = useRef(null);
  const triggerRef = useRef(null);

  const shown = category === "All" ? images : images.filter((i) => i.category === category);
  const current = open !== null ? shown[open] : null;

  const close = useCallback(() => {
    setOpen(null);
    triggerRef.current?.focus();
  }, []);
  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  if (images.length === 0) return null;

  return (
    <section className="sec leaf gal" id="gallery" aria-labelledby="gallery-title">
      <div className="w stack" style={{ gap: 36 }}>
        <div className="row sp">
          <div className="stack" style={{ gap: 14 }}>
            <span className="gal-eyebrow">Photo gallery</span>
            <h2 id="gallery-title">Moments from the field.</h2>
            <p>Mission exhibitions and research trainings, in pictures.</p>
          </div>
          <Chips items={categories} active={category} onSelect={setCategory} label="Filter gallery" />
        </div>

        <p className="gal-count" aria-live="polite">
          {shown.length} {shown.length === 1 ? "photo" : "photos"}
        </p>

        <ul className="gal-grid">
          {shown.map((img, i) => (
            <li key={img.id}>
              <button
                type="button"
                className="gal-item"
                aria-label={`Open ${img.alt}`}
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setOpen(i);
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
                <span className="gal-tag">{img.category}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <div className="gal-box" role="dialog" aria-modal="true" aria-label={current.alt} onClick={close}>
          <button ref={closeRef} type="button" className="gal-x" aria-label="Close photo" onClick={close}>
            ×
          </button>
          {shown.length > 1 && (
            <>
              <button
                type="button"
                className="gal-nav prev"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="gal-nav next"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
              >
                ›
              </button>
            </>
          )}
          <figure onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt} />
            <figcaption>
              <b>{current.category}</b>
              <span>
                {open + 1} / {shown.length}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
