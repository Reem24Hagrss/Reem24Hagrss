import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';
import Tags from './Tags.jsx';

// Modal showing one project's case study. Pass `project={null}` to close it.
export default function CaseStudyDialog({ project, sections, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (project && !el.open) el.showModal();
    if (!project && el.open) el.close();
  }, [project]);

  // A click that lands on the <dialog> itself (not its content) is a backdrop click.
  const closeOnBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog ref={ref} onClose={onClose} onClick={closeOnBackdrop}>
      {project && (
        <div className="dialog">
          <button className="close" aria-label="Close case study" onClick={onClose}>
            <Icon name="close" />
          </button>
          <div className="eyebrow">Case study / {project.type}</div>
          <h2>{project.title}</h2>
          {sections.map(({ key, label }) => (
            <div key={key}>
              <h3>{label}</h3>
              <p>{project[key]}</p>
            </div>
          ))}
          <Tags items={project.tags} />
        </div>
      )}
    </dialog>
  );
}
