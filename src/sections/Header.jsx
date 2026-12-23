import { useState } from 'react';
import Icon from '../components/Icon.jsx';

export default function Header({ initials, links }) {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <nav className="wrap nav">
        <a className="logo" href="#home">
          {initials}
          <span>.</span>
        </a>
        <button
          className="menu"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name="menu" />
        </button>
        <div className={`navlinks ${open ? 'open' : ''}`}>
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
