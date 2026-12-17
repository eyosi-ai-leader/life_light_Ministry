"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";
import PeopleCarousel, { Photo } from "@/components/features/peoples/PeopleCarousel";
import { peoples } from "@/data/peoples";
import "./Peoples.css";

const total = peoples.length;
const pad = (n) => String(n).padStart(2, "0");

const tabs = [
  { key: "story", label: "Who they are" },
  { key: "life", label: "Daily life" },
  { key: "beliefs", label: "What they believe" },
  { key: "needs", label: "Their needs" },
  { key: "pray", label: "Pray" },
];

const scrollToId = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function PeoplesView() {
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState("story");
  const [prayed, setPrayed] = useState({});

  const p = peoples[index];
  const ready = Boolean(p.story);
  const visible = ready ? tabs : tabs.filter((t) => t.key === "pray");
  const current = visible.some((t) => t.key === tab) ? tab : "pray";
  const done = p.prayers.filter((_, i) => prayed[`${p.id}:${i}`]).length;

  const choose = (i) => {
    setIndex(i);
    setTab("story");
    window.history.replaceState(null, "", `#${peoples[i].id}`);
  };
  const pick = (i) => {
    choose(i);
    scrollToId("pe-detail");
  };

  // open the right people from a link such as /peoples#afar
  useEffect(() => {
    const fromHash = () => {
      const i = peoples.findIndex((x) => x.id === window.location.hash.slice(1));
      if (i >= 0) {
        setIndex(i);
        setTab("story");
      }
    };
    const t = setTimeout(fromHash, 0);
    window.addEventListener("hashchange", fromHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  return (
    <main>
      <PageHeader title="Seven peoples, one hope." text="Select a people group to learn about them and pray." />

      <section className="sec pe">
        <div className="w stack" style={{ gap: 12 }}>
          <h2>Choose a people.</h2>
          <p>The cards slide by themselves. Open one to read their story and pray.</p>
        </div>

        <PeopleCarousel selectedId={p.id} onPick={pick} />

        <div className="w" id="pe-detail">
          {/* profile */}
          <article className="pe-profile" key={p.id} aria-live="polite">
            <div className="pe-photo">
              <Photo id={p.id} name={p.name} />
            </div>
            <div className="pe-info">
              <span className="pe-kicker">
                People {pad(index + 1)} of {pad(total)}
              </span>
              <h2>{p.name}</h2>
              <span className="pe-region">{p.region}</span>
              <p>{p.short}</p>
              <dl className="pe-facts">
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="row">
                <Button
                  onClick={() => {
                    setTab("pray");
                    scrollToId("pe-reader");
                  }}
                >
                  Pray for them
                </Button>
              </div>
            </div>
          </article>

          {/* reader: one chapter at a time, no long scrolling */}
          <div className="pe-reader" id="pe-reader">
            <Chips
              items={visible.map((t) => t.label)}
              active={visible.find((t) => t.key === current).label}
              onSelect={(label) => setTab(visible.find((t) => t.label === label).key)}
              label={`About the ${p.name}`}
            />

            <div className="pe-panel" key={`${p.id}-${current}`}>
              {current === "pray" ? (
                <div className="stack" style={{ gap: 24 }}>
                  <div className="pe-meter" aria-live="polite">
                    <b>
                      {done} of {p.prayers.length} prayed
                    </b>
                    <div className="pe-track">
                      <i style={{ width: `${(done / p.prayers.length) * 100}%` }} />
                    </div>
                  </div>
                  <ul className="pe-list">
                    {p.prayers.map((text, i) => {
                      const key = `${p.id}:${i}`;
                      const on = Boolean(prayed[key]);
                      return (
                        <li key={key}>
                          <button
                            type="button"
                            className="pe-pr"
                            aria-pressed={on}
                            onClick={() => setPrayed((s) => ({ ...s, [key]: !s[key] }))}
                          >
                            <span className="pe-tick" aria-hidden="true">
                              {on ? "✓" : i + 1}
                            </span>
                            <span>{text}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  {done === p.prayers.length && (
                    <p className="pe-thanks">Thank you for praying. Ask the Lord of the harvest to send workers.</p>
                  )}
                </div>
              ) : (
                <div className={`pe-text${current === "needs" ? " need" : ""}`}>
                  {p[current].map((text, i) => (
                    <p key={i}>{text}</p>
                  ))}
                </div>
              )}
            </div>

            {!ready && current === "pray" && (
              <p className="pe-soon">The full profile of the {p.name} is on its way. You can already pray above.</p>
            )}

            <div className="row pe-nav">
              <Button variant="out" onClick={() => pick((index - 1 + total) % total)}>
                Previous people
              </Button>
              <Button onClick={() => pick((index + 1) % total)}>Next: {peoples[(index + 1) % total].name}</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w two">
          <h2>Pray with us</h2>
          <div className="stack">
            <p style={{ fontSize: 22 }}>
              Prayer comes first in every movement. Choose a people group above and pray for open hearts, sent
              workers and local leaders.
            </p>
            <Button href="/contact" variant="olive" style={{ alignSelf: "flex-start" }}>
              Request prayer updates
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}