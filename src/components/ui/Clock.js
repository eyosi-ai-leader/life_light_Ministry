"use client";

import { useEffect, useState } from "react";
import "./Clock.css";

export default function Clock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          timeZone: "Africa/Addis_Ababa",
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    const first = setTimeout(update, 0);
    const id = setInterval(update, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  return <p className="clk">{time ? `Addis Ababa \u00B7 ${time} EAT` : "Addis Ababa"}</p>;
}