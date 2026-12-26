import Link from "next/link";
import Image from "next/image";
import "./NewsCards.css";

// Grid of news cards. Used on the Home page preview and on the News page.
export default function NewsCards({ items }) {
  return (
    <div className="news">
      {items.map((n) => (
        <Link key={n.id} href={`/news/${n.id}`} lang={n.lang} className="news-card">
          {n.image ? (
            <Image src={n.image} alt={n.title} width={902} height={1280} sizes="(max-width: 640px) 100vw, 400px" />
          ) : (
            <i style={{ background: n.color }} />
          )}
          <b>
            {n.date} · {n.category}
          </b>
          <h3>{n.title}</h3>
          <p>{n.summary}</p>
        </Link>
      ))}
    </div>
  );
}