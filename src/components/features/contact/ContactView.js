"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import "./Contact.css";

export default function ContactView() {
  const [ready, setReady] = useState(false);

  const send = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Message from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} (${data.get("email")})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setReady(true);
  };

  return (
    <main>
      <PageHeader title="Let's talk." text="Call, write or send us a message. We would love to hear from you." />

      <section className="sec">
        <div className="w two">
          {ready ? (
            <div className="t o">
              <h2>Message ready.</h2>
              <p>Send it from your email app. Thank you.</p>
              <Button onClick={() => setReady(false)}>Write another</Button>
            </div>
          ) : (
            <form className="stack" onSubmit={send}>
              <h3>To: Life and Light Ministry</h3>
              <div>
                <label htmlFor="name">Your name</label>
                <input id="name" name="name" type="text" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="email">Your email</label>
                <input id="email" name="email" type="email" autoComplete="email" required />
              </div>
              <div>
                <label htmlFor="message">Your message</label>
                <textarea id="message" name="message" rows={6} required />
              </div>
              <button type="submit" className="btn gold" style={{ alignSelf: "flex-start" }}>
                Seal and send
              </button>
            </form>
          )}

          <div className="stack">
            <div className="ci">
              <span>Phone</span>
              {siteConfig.phones.map((phone) => (
                <b key={phone}>{phone}</b>
              ))}
            </div>
            <div className="ci">
              <span>Email</span>
              <b>{siteConfig.email}</b>
            </div>
            <div className="ci">
              <span>Website</span>
              <b>{siteConfig.domain}</b>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}