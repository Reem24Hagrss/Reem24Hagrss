import {
  siDjango,
  siDocker,
  siGit,
  siJavascript,
  siLaravel,
  siMongodb,
  siMysql,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siVuedotjs,
  siWordpress,
} from 'simple-icons';

// Technology logos available to the hero illustration. The keys are what
// `hero.skillIcons` in portfolio.json refers to.
const ICONS = {
  laravel: siLaravel,
  php: siPhp,
  react: siReact,
  vue: siVuedotjs,
  javascript: siJavascript,
  python: siPython,
  django: siDjango,
  mysql: siMysql,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  docker: siDocker,
  git: siGit,
  wordpress: siWordpress,
};

// Brand colours that are too pale to read on the light bubble, darkened.
const COLOR_OVERRIDES = {
  react: '#0a9cc2',
  vue: '#2f9e6b',
  javascript: '#b89600',
};

// Returns { path, color } for a skill key (path is drawn on a 24×24 grid),
// or undefined if the key is unknown.
export function skillIcon(key) {
  const icon = ICONS[key];
  return icon && { path: icon.path, color: COLOR_OVERRIDES[key] ?? `#${icon.hex}` };
}
