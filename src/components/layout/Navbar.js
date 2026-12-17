"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import "./Navbar.css";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement;
      const max = Math.max(1, d.scrollHeight - d.clientHeight);
      if (barRef.current) barRef.current.style.transform = `scaleX(${d.scrollTop / max})`;
    };
    const first = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const goLight = root.getAttribute("data-theme") !== "light";
    if (goLight) root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem("llm-theme", goLight ? "light" : "dark");
    } catch {}
  };

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <div id="bar" ref={barRef} />
      <header className="nav">
        <Link href="/" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/images/logo.jpg"
            alt={`${siteConfig.name}. ${siteConfig.tagline}`}
            width={170}
            height={168}
            priority
          />
        </Link>

        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="lk"
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>

        <nav className={`links${open ? " open" : ""}`} id="lk" aria-label="Main">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={siteConfig.donate.href}
            className="g"
            aria-current={isActive(siteConfig.donate.href) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {siteConfig.donate.label}
          </Link>
        </nav>

        <button
          type="button"
          className="tg"
          aria-label="Switch between light and dark mode"
          onClick={toggleTheme}
        >
          <svg className="su" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.5" />
            <path
              d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <svg className="mo" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.5 14.5A9 9 0 0 1 9.5 3.5a9 9 0 1 0 11 11z" />
          </svg>
        </button>
      </header>
    </>
  );
}