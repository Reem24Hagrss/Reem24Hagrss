import Section from '../components/Section.jsx';

export default function Education({ eyebrow, heading, items }) {
  return (
    <Section id="education" eyebrow={eyebrow} heading={heading}>
      <div className="timeline">
        {items.map(({ date, degree, school, description }) => (
          <article key={degree}>
            <small>{date}</small>
            <h3>
              {degree} <span>· {school}</span>
            </h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
