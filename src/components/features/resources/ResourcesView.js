"use client";

import { useState } from "react";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";
import { mentoringLevels } from "@/data/resources";
import { peoples } from "@/data/peoples";
import "./Resources.css";

export default function ResourcesView() {
  const [level, setLevel] = useState(mentoringLevels[0]);
  const [query, setQuery] = useState("");
  const results = peoples.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <main>
      <PageHeader title="Tools to train, research and reach." text="Materials for church planters, trainers and researchers." />

      <section className="sec">
        <div className="w stack">
          <h2>DMM training</h2>
          <Chips items={mentoringLevels} active={level} onSelect={setLevel} label="Mentoring levels" />
          <div className="t o" aria-live="polite">
            <h3>DMM Mentoring {level}</h3>
            <p>[Describe {level}: who it is for, what is covered and how it is taught.]</p>
            <Link className="tag" href="/contact">Ask about {level}</Link>
          </div>
        </div>
      </section>

      <section className="sec leaf">
        <div className="w two">
          <div className="stack">
            <h2>Research training</h2>
            <p>[Describe the research training: who it is for, format and how to join.]</p>
            <Button href="/contact" variant="olive" style={{ alignSelf: "flex-start" }}>
              Ask about training
            </Button>
          </div>
          <div className="stack">
            <h2>Movement testimonies</h2>
            <p>[Add short testimonies of disciple making movements, with permission and with names protected where needed.]</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w stack">
          <h2>Ethiopia people groups list</h2>
          <p>Search the list. More groups will be added.</p>
          <label htmlFor="people-search">Search</label>
          <input
            id="people-search"
            type="search"
            placeholder="Type a people group"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <ul className="pgl">
            {results.map((p) => (
              <li key={p.name}>
                <b>{p.name}</b>
                <p>{p.summary}</p>
              </li>
            ))}
            {results.length === 0 && (
              <li>
                <b>No match</b>
                <p>Try another name.</p>
              </li>
            )}
          </ul>
        </div>
      </section>
    </main>
  );
}