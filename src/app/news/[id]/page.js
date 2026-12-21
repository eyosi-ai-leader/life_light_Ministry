import { notFound } from "next/navigation";
import NewsArticle from "@/components/features/news/NewsArticle";
import { newsItems } from "@/data/news";

export function generateStaticParams() {
  return newsItems.map((n) => ({ id: n.id }));
}

async function findPost(params) {
  const { id } = await params;
  return newsItems.find((n) => n.id === id);
}

export async function generateMetadata({ params }) {
  const post = await findPost(params);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: { title: post.title, description: post.summary, images: post.image ? [post.image] : [] },
  };
}

export default async function NewsPostPage({ params }) {
  const post = await findPost(params);
  if (!post) notFound();
  return <NewsArticle post={post} />;
}