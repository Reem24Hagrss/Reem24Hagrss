export default function Stats({ items }) {
  return (
    <div className="wrap stats">
      {items.map(({ value, label }) => (
        <div key={label}>
          <strong>{value}</strong>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
