import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import { sections } from "@/data/resources";
import "./Resources.css";

export default function ResourcesView() {
  return (
    <main>
      <PageHeader title="Resources and Training" text="Materials for church planters, trainers and researchers." />

      {sections.map((s, i) => (
        <section key={s.id} id={s.id} className={`sec${i % 2 === 1 ? " leaf" : ""}`}>
          <div className="w res">
            <div>
              <span className="res-n">{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.title}</h2>
            </div>
            <div className="res-body">
              {s.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {s.cta && (
                <div>
                  <Button href={s.cta.href} variant="olive">
                    {s.cta.label}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}