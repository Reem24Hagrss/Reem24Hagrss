import Icon from '../components/Icon.jsx';

export default function Contact({ contact, profile }) {
  return (
    <section id="contact" className="wrap section">
      <div className="contact">
        <div className="eyebrow">{contact.eyebrow}</div>
        <h2>{contact.heading}</h2>
        <p>{contact.text}</p>
        <div className="actions">
          <a className="btn primary" href={`mailto:${profile.email}`}>
            <Icon name="mail" /> {contact.emailLabel}
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            {contact.linkedinLabel} <Icon name="external" />
          </a>
          <a className="btn" href={profile.whatsapp} target="_blank" rel="noreferrer">
            <Icon name="chat" /> {contact.whatsappLabel}
          </a>
          <a className="btn" href={`tel:${profile.mobile.replace(/\s/g, '')}`}>
            <Icon name="phone" /> {profile.mobile}
          </a>
        </div>
      </div>
    </section>
  );
}
