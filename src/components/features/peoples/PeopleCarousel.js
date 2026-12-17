"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { peoples } from "@/data/peoples";
import { peopleImages } from "@/data/peopleImages";
import "./PeopleCarousel.css";

const total = peoples.length;
const pad = (n) => String(n).padStart(2, "0");

// Photo with a soft placeholder when the image is missing
export function Photo({ id, name }) {
  const [failed, setFailed] = useState(false);
  const src = peopleImages[id];

  if (!src || failed) {
    return (
      <span className="pc-ph" aria-hidden="true">
        {name.charAt(0)}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`${name} people`}
      loading="lazy"
      onError={() => setFailed(true)}
      ref={(el) => {
        if (el && el.complete && el.naturalWidth === 0) setFailed(true);
      }}
    />
  );
}

// Horizontal carousel of the peoples. Slides by itself, swipes on phones.
// Home page: no props, each card links to its story.
// Focus page: pass onPick(index) and selectedId so a card selects that people.
export default function PeopleCarousel({ selectedId, onPick }) {
  const trackRef = useRef(null);
  const rafRef = useRef(0);
  const [active, setActive] = useState(0);
  const [today, setToday] = useState(-1);
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);

  const goTo = useCallback((i, instant = false) => {
    const track = trackRef.current;
    const card = track?.children[i];
    if (!track || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: instant || reduce ? "auto" : "smooth",
    });
  }, []);

  // start on today's people group (a new one each day)
  useEffect(() => {
    const t = setTimeout(() => {
      const d = Math.floor(Date.now() / 864e5) % total;
      setToday(d);
      setActive(d);
      goTo(d, true);
    }, 0);
    return () => clearTimeout(t);
  }, [goTo]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  // find the card nearest to the center while scrolling
  const onScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const track = trackRef.current;
      if (!track) return;
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      Array.from(track.children).forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    });
  };

  const step = (dir) => goTo((active + dir + total) % total);

  return (
    <div className={`pc${stopped || hover ? " is-paused" : ""}`} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <ul
        className="pc-track"
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-roledescription="carousel"
        aria-label="Peoples we serve"
      >
        {peoples.map((p, i) => (
          <li
            key={p.id}
            className={`pc-item${i === active ? " is-active" : ""}${p.id === selectedId ? " is-selected" : ""}`}
            onClick={() => i !== active && goTo(i)}
          >
            <article className="pc-card">
              <div className="pc-img">
                <Photo id={p.id} name={p.name} />
                <span className="pc-n">{pad(i + 1)}</span>
                {i === today && <span className="pc-today">Today</span>}
                <span className="pc-region">{p.region}</span>
              </div>
              <div className="pc-body">
                <h3>{p.name}</h3>
                <p>{p.short}</p>
                {onPick ? (
                  <button type="button" className="pc-go" onClick={() => onPick(i)}>
                    {p.id === selectedId ? "Reading now" : "Open profile"} <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <Link className="pc-go" href={`/peoples#${p.id}`}>
                    Read their story <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>

      <div className="pc-bar">
        <ol className="pc-dots" aria-label="Choose a people">
          {peoples.map((x, i) => (
            <li key={x.id}>
              <button
                type="button"
                className="pc-dot"
                aria-label={`Show ${x.name}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                {i === active && (
                  <i
                    key={active}
                    className="pc-fill"
                    aria-hidden="true"
                    onAnimationEnd={(e) => e.target === e.currentTarget && goTo((active + 1) % total)}
                  />
                )}
              </button>
            </li>
          ))}
        </ol>
        <div className="pc-ctl">
          <button type="button" className="pc-arrow" aria-label="Previous people" onClick={() => step(-1)}>
            ‹
          </button>
          <button type="button" className="pc-arrow" aria-label="Next people" onClick={() => step(1)}>
            ›
          </button>
          <button type="button" className="pc-pause" onClick={() => setStopped((s) => !s)}>
            {stopped ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </div>
  );
}