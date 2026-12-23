import Section from '../components/Section.jsx';
import Tags from '../components/Tags.jsx';

export default function Skills({ eyebrow, heading, items }) {
  return (
    <Section id="skills" eyebrow={eyebrow} heading={heading}>
      <div className="skill-grid">
        {items.map(({ number, title, description }) => (
          <article className="panel" key={number}>
            <span className="num">{number}</span>
            <h3>{title}</h3>
            <Tags items={description} />
          </article>
        ))}
      </div>
    </Section>
  );
}
