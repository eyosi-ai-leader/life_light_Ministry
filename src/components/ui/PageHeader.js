import "./PageHeader.css";

export default function PageHeader({ title, text }) {
  return (
    <section className="ph">
      <div className="w stack" style={{ gap: 24 }}>
        <h1>{title}</h1>
        {text && <p style={{ maxWidth: "34ch" }}>{text}</p>}
      </div>
    </section>
  );
}