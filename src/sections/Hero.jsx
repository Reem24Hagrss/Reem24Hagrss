import Art from '../components/Art.jsx';
import Icon from '../components/Icon.jsx';

export default function Hero({ profile, hero }) {
  const { status, intro, primaryAction, secondaryAction, skillIcons } = hero;

  return (
    <section id="home" className="hero wrap">
      <div>
        <div className="status">
          <i /> {status}
        </div>
        <h1>
          {profile.name}
          <span>.</span>
        </h1>
        <h2 className="hero-title">{profile.title}</h2>
        <p className="lead">{intro}</p>
        <div className="actions">
          <a className="btn primary" href={primaryAction.href}>
            {primaryAction.label} <Icon name="arrow" />
          </a>
          <a className="btn" href={secondaryAction.href}>
            {secondaryAction.label}
          </a>
        </div>
      </div>
      <div className="hero-art">
        <Art skills={skillIcons} />
      </div>
    </section>
  );
}
