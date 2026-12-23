"use client";

import { useEffect, useRef, useState } from "react";
import "./CopyButton.css";

// Copies `text` to the clipboard and briefly confirms it.
export default function CopyButton({ text, label = "copy", doneLabel = "copied ✓" }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for browsers that block the clipboard API
      const el = document.createElement("textarea");
      el.value = text;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand("copy");
      } catch {}
      document.body.removeChild(el);
    }
    setDone(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 2000);
  }

  return (
    <button type="button" className="copy-btn" onClick={copy} aria-live="polite">
      {done ? doneLabel : label}
    </button>
  );
}