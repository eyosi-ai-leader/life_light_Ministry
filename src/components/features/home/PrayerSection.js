import Button from "@/components/ui/Button";
import PeopleCarousel from "@/components/features/peoples/PeopleCarousel";

export default function PrayerSection() {
  return (
    <section className="sec pc-sec">
      <div className="w stack" style={{ gap: 20 }}>
        <div className="row sp">
          <div className="stack" style={{ gap: 14 }}>
            <span className="pc-eyebrow">Pray today</span>
            <h2 style={{ maxWidth: "12ch" }}>The peoples we serve.</h2>
          </div>
          <Button href="/peoples" variant="out">
            Open the focus page
          </Button>
        </div>
      </div>
      <PeopleCarousel />
    </section>
  );
}