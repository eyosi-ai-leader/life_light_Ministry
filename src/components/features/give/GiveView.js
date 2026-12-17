"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import Chips from "@/components/ui/Chips";

const frequencies = ["Monthly", "One time"];
const amounts = ["500", "1,000", "2,500"];
const account = "[account name and number]";

export default function GiveView() {
  const [frequency, setFrequency] = useState("Monthly");
  const [preset, setPreset] = useState("1,000");
  const [custom, setCustom] = useState("");
  const [status, setStatus] = useState("");

  const total = custom ? Number(custom).toLocaleString("en-US") : preset;

  const pickAmount = (value) => {
    setPreset(value);
    setCustom("");
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`Life and Light Ministry account: ${account}`);
      setStatus("Account details copied.");
    } catch {
      setStatus("Could not copy. Please select the text and copy it.");
    }
  };

  return (
    <main>
      <PageHeader title="Give so more can hear." text="Gifts fund training, mentoring and outreach among the unreached." />

      <section className="sec">
        <div className="w two">
          <div className="stack" style={{ gap: 24 }}>
            <h2>Choose your gift</h2>
            <Chips items={frequencies} active={frequency} onSelect={setFrequency} label="Frequency" />
            <Chips items={amounts} active={custom ? "" : preset} onSelect={pickAmount} label="Amount in ETB" />
            <div>
              <label htmlFor="amount">Or enter another amount (ETB)</label>
              <input
                id="amount"
                type="number"
                min="1"
                placeholder="Amount"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
              />
            </div>
          </div>

          <div className="panel stack">
            <h2 style={{ color: "var(--gold)" }}>{total} ETB</h2>
            <p>{frequency} gift to Life and Light Ministry.</p>
            <p>Bank account: {account}</p>
            <div className="row">
              <Button onClick={copy}>Copy account details</Button>
              <Button href="/contact" variant="out">Ask a question</Button>
            </div>
            <p aria-live="polite">{status}</p>
          </div>
        </div>
      </section>
    </main>
  );
}