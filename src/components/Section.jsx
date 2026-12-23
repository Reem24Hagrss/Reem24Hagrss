// Shared shell for the numbered content sections: eyebrow label + heading + body.
export default function Section({ id, eyebrow, heading, children }) {
  return (
    <section id={id} className="wrap section">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{heading}</h2>
      {children}
    </section>
  );
}
