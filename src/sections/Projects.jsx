import Art from '../components/Art.jsx';
import Icon from '../components/Icon.jsx';
import Section from '../components/Section.jsx';
import Tags from '../components/Tags.jsx';

export default function Projects({ eyebrow, heading, intro, caseLabel, items, onSelect }) {
  return (
    <Section id="projects" eyebrow={eyebrow} heading={heading}>
      <p>{intro}</p>
      <div className="project-grid">
        {items.map((project, i) => (
          <article className="project panel" key={project.title}>
            <div className={`project-art ${project.color}`}>
              <Art variant={`p${i}`} />
            </div>
            <div className="project-body">
              <small>{project.type}</small>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Tags items={project.tags} />
              <button className="case" onClick={() => onSelect(project)}>
                {caseLabel} <Icon name="arrow" size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
