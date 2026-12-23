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
//
// `box` is the area the logo actually covers on its 24×24 grid, as
// [x, y, width, height]. Wide logos such as PHP only use a strip of the grid,
// so knowing the box lets each logo be scaled up to fill its bubble.
const ICONS = {
  laravel: { icon: siLaravel, box: [0.34, 0, 23.31, 24] },
  php: { icon: siPhp, box: [0, 5.69, 24, 12.63] },
  react: { icon: siReact, box: [0, 1.31, 24, 21.38], color: '#0a9cc2' },
  vue: { icon: siVuedotjs, box: [0, 1.61, 24, 20.78], color: '#2f9e6b' },
  javascript: { icon: siJavascript, box: [0, 0, 24, 24], color: '#b89600' },
  python: { icon: siPython, box: [0.13, 0, 23.74, 24] },
  django: { icon: siDjango, box: [2.69, 0, 18.63, 24] },
  mysql: { icon: siMysql, box: [0, 3.85, 24, 16.3] },
  postgresql: { icon: siPostgresql, box: [0.42, 0, 23.17, 24] },
  mongodb: { icon: siMongodb, box: [6.61, 0, 10.78, 24] },
  docker: { icon: siDocker, box: [0, 5, 24, 14] },
  git: { icon: siGit, box: [0, 0, 24, 24] },
  wordpress: { icon: siWordpress, box: [0, 0, 24, 24] },
};
// `color` above overrides brand colours that are too pale on the light bubble.

// Returns how to draw a skill key inside a circle of the given radius centred
// on 0,0 — { path, color, transform } — or undefined if the key is unknown.
export function skillIcon(key, radius = 15) {
  const entry = ICONS[key];
  if (!entry) return undefined;

  const [x, y, width, height] = entry.box;
  // Largest scale at which the logo's corners still sit inside the circle.
  const scale = radius / (Math.hypot(width, height) / 2);
  const cx = x + width / 2;
  const cy = y + height / 2;

  return {
    path: entry.icon.path,
    color: entry.color ?? `#${entry.icon.hex}`,
    transform: `scale(${scale.toFixed(3)}) translate(${-cx} ${-cy})`,
  };
}
