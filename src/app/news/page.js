import NewsView from "@/components/features/news/NewsView";
import { getGalleryImages } from "@/lib/gallery";

export const metadata = { title: "Blog and News" };

export default function NewsPage() {
  const galleryImages = getGalleryImages();
  return <NewsView galleryImages={galleryImages} />;
}
