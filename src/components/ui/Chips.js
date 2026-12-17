export default function Chips({ items, active, onSelect, label }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item}
          type="button"
          className="chip"
          aria-pressed={item === active}
          onClick={() => onSelect(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}