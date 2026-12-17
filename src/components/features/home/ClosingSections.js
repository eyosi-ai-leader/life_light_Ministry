import Button from "@/components/ui/Button";
import NewsCards from "@/components/features/news/NewsCards";
import CommitmentSection from "@/components/features/home/CommitmentSection";
import { newsItems } from "@/data/news";
import "./ClosingSections.css";

export default function ClosingSections() {
  return (
    <>
      <CommitmentSection />

      <section className="sec">
        <div className="w stack" style={{ gap: 44 }}>
          <div className="row sp">
            <h2>Updates and news.</h2>
            <Button href="/news" variant="olive">
              All updates
            </Button>
          </div>
          <NewsCards items={newsItems.slice(0, 3)} />
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="band">
            <div className="stack">
              <h2 style={{ maxWidth: "12ch" }}>Help us carry the light further.</h2>
              <p>Your gift supports training, mentoring and outreach among the unreached.</p>
            </div>
            <Button href="/give" variant="olive">
              Donate today
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}