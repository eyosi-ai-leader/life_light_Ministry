"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader";
import Chips from "@/components/ui/Chips";
import NewsCards from "@/components/features/news/NewsCards";
import Gallery from "@/components/features/gallery/Gallery";
import { newsCategories, newsItems } from "@/data/news";

export default function NewsView({ galleryImages = [] }) {
  const [category, setCategory] = useState("All");
  const items = category === "All" ? newsItems : newsItems.filter((n) => n.category === category);

  return (
    <main>
      <PageHeader title="Updates from the field." text="News and stories as movements grow." />

      <section className="sec">
        <div className="w stack" style={{ gap: 32 }}>
          <Chips items={newsCategories} active={category} onSelect={setCategory} label="Filter news" />
          <NewsCards items={items} />
        </div>
      </section>

      <Gallery images={galleryImages} />
    </main>
  );
}
