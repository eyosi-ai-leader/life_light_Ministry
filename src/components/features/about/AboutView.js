import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import { commitments, vision, mission, faqs } from "@/data/about";
import "./About.css";

const intro = [
  {
    title: "Who we are",
    lead: "LLM is a ministry that works alongside local churches and partner organizations in the Horn and East Africa region to train leaders, mentor workers, and mobilize outreach efforts.",
    text: "We exist to serve the church, so that movements are owned and carried on by local believers.",
  },
  {
    title: "Why we exist",
    lead: "Many peoples in the Horn and East Africa have little access to the gospel in a way they can understand.",
    text: "We help churches and workers reach them with sustainable, reproducible ministry models.",
    tone: "leaf",
  },
];

export default function AboutView() {
  return (
    <main>
      <PageHeader
        title="Rooted in the Horn, built on one conviction."
        text="Life and Light Ministry (LLM) helps start and support Disciple Making Movements among Muslim and other unreached peoples."
      />

      {intro.map((block) => (
        <section key={block.title} className={`sec ${block.tone ?? ""}`}>
          <div className="w two">
            <h2>{block.title}</h2>
            <div className="stack">
              <p className="lead">{block.lead}</p>
              <p>{block.text}</p>
            </div>
          </div>
        </section>
      ))}

      <section className="sec">
        <div className="w two">
          <div className="t o statement">
            <h2>Vision</h2>
            <p className="lead">{vision}</p>
          </div>
          <div className="t n statement">
            <h2>Mission</h2>
            <p className="lead">{mission}</p>
          </div>
        </div>
      </section>

      <section className="sec leaf">
        <div className="w stack" style={{ gap: 40 }}>
          <h2>Our commitments.</h2>
          <ul className="cm">
            {commitments.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="w two">
          <h2>Questions we often hear</h2>
          <div className="faq">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
            <p>
              Have another question? <Link href="/contact">Contact us</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="w stack" style={{ gap: 28 }}>
          <h2>Want to walk with us?</h2>
          <p>Partner with us through prayer, training or giving.</p>
          <div className="row">
            <Button href="/contact">Get in touch</Button>
            <Button href="/resources" variant="out">
              See resources
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}