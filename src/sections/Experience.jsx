import Section from '../components/Section.jsx';
import Tags from '../components/Tags.jsx';

export default function Experience({ eyebrow, heading, items }) {
  return (
    <Section id="experience" eyebrow={eyebrow} heading={heading}>
      <div className="timeline">
        {items.map(({ date, role, company, stack, highlights }) => (
          <article key={`${company}-${date}`}>
            <small>{date}</small>
            <h3>
              {role} <span>· {company}</span>
            </h3>
            <ul>
              {highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <Tags items={stack} />
          </article>
        ))}
      </div>
    </Section>
  );
}
