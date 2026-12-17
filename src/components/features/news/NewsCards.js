import Link from "next/link";
import "./NewsCards.css";

// Grid of news cards. Used on the Home page preview and on the News page.
export default function NewsCards({ items }) {
  return (
    <div className="news">
      {items.map((n) => (
        <Link key={n.id} href="/news">
          <i style={{ background: n.color }} />
          <b>
            {n.date} {n.category}
          </b>
          <h3>{n.title}</h3>
          <p>{n.summary}</p>
        </Link>
      ))}
    </div>
  );
}