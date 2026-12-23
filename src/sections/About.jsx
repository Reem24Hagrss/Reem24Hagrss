import Section from '../components/Section.jsx';

export default function About({ eyebrow, heading, paragraphs }) {
  return (
    <Section id="about" eyebrow={eyebrow} heading={heading}>
      {paragraphs.map((text, i) => (
        <p className="wide" key={i}>
          {text}
        </p>
      ))}
    </Section>
  );
}
