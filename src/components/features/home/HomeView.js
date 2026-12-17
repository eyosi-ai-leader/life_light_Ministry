import Hero from "@/components/features/home/Hero";
import ReadingSection from "@/components/features/home/ReadingSection";
import FocusSection from "@/components/features/home/FocusSection";
import StepsSection from "@/components/features/home/StepsSection";
import StatsSection from "@/components/features/home/StatsSection";
import MultiplySection from "@/components/features/home/MultiplySection";
import PrayerSection from "@/components/features/home/PrayerSection";
import ResourcesSection from "@/components/features/home/ResourcesSection";
import ClosingSections from "@/components/features/home/ClosingSections";

export default function HomeView() {
  return (
    <main>
      <Hero />
      <ReadingSection />
      <FocusSection />
      <StepsSection />
      <StatsSection />
      <MultiplySection />
      <PrayerSection />
      <ResourcesSection />
      <ClosingSections />
    </main>
  );
}
