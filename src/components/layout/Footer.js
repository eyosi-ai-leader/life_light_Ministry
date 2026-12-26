"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Clock from "@/components/ui/Clock";
import SocialIcons from "@/components/ui/SocialIcons";
import { siteConfig } from "@/config/site";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: connect this form to an email service later.
    setMessage("Thank you. [Connect this form to your email service.]");
    setEmail("");
  };

  return (
    <footer>
      <div className="w">
        <div className="fg">
          <div className="stack">
            <Image
              className="logo-on-dark"
              src="/images/logo.jpg"
              alt={siteConfig.name}
              width={300}
              height={297}
              style={{ width: 150, height: "auto" }}
            />
            <Image
              className="logo-on-light"
              src="/images/logo.jpg"
              alt={siteConfig.name}
              width={170}
              height={168}
              style={{ width: 150, height: "auto" }}
            />
            <p>Disciple making movements among the unreached in the Horn and East Africa.</p>
            <SocialIcons />
            <Clock />
          </div>

          <div>
            <h3>Explore</h3>
            {siteConfig.nav.slice(1, 5).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>

          <div>
            <h3>Reach us</h3>
            <Link href="/contact">Contact</Link>
            <Link href="/give">Donate</Link>
            <p>{siteConfig.phones[0]}</p>
          </div>

          <form className="stack" style={{ gap: 10 }} onSubmit={onSubmit}>
            <h3>Get updates</h3>
            <label htmlFor="ne" style={{ color: "#C5CCAA" }}>
              Your email
            </label>
            <input
              id="ne"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn gold" type="submit">
              Join the list
            </button>
            <p role="status">{message}</p>
          </form>
        </div>
      </div>
    </footer>
  );
}