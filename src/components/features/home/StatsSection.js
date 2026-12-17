"use client";

import Counter from "@/components/ui/Counter";
import { spotlight } from "@/lib/utils";
import { peoples } from "@/data/peoples";
import { mentoringLevels } from "@/data/resources";
import { commitments } from "@/data/about";

export default function StatsSection() {
  return (
    <section className="sec leaf">
      <div className="w">
        <div className="bento">
          <div className="t o s2" onPointerMove={spotlight}>
            <Counter to={peoples.length} />
            <p>focus peoples</p>
          </div>
          <div className="t y s2" onPointerMove={spotlight}>
            <Counter to={mentoringLevels.length} />
            <p>mentoring levels</p>
          </div>
          <div className="t n s2" onPointerMove={spotlight}>
            <Counter to={commitments.length} />
            <p>core commitments</p>
          </div>
        </div>
      </div>
    </section>
  );
}