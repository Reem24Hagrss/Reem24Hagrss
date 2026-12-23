// Decorative illustration. `variant` must be unique per instance on the page,
// because it namespaces the SVG gradient/pattern ids. The `art-*` classes are
// styling hooks for the animated version (see style.css).
import { skillIcon } from './skillIcons.js';

// The orbit ellipse (rx 150, ry 52, centred on 200,150) as a path, so a
// bubble can travel along it.
const ORBIT_PATH = 'M350 150a150 52 0 1 1-300 0a150 52 0 1 1 300 0';

// A fixed spot on the orbit (fraction 0–1 of a lap), for when motion is off.
function orbitPoint(fraction) {
  const t = fraction * 2 * Math.PI;
  return `translate(${(200 + 150 * Math.cos(t)).toFixed(1)} ${(150 + 52 * Math.sin(t)).toFixed(1)})`;
}

// The logo inside one bubble, scaled to fill it.
function SkillMark({ skill }) {
  const { path, color, transform } = skillIcon(skill);
  return <path d={path} transform={transform} fill={color} stroke="none" />;
}

// `skills` (a list of keys from skillIcons.js) turns the illustration into an
// atom: three orbits, with the skill logos circling the brain as bubbles.
export default function Art({ variant = 'hero', skills = [] }) {
  const known = skills.filter((skill) => skillIcon(skill));
  const animated = known.length > 0;
  const reducedMotion =
    animated && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const orbits = animated ? [-60, 0, 60] : [-27, 27];
  const grad = `grad-${variant}`;
  const grid = `grid-${variant}`;

  return (
    <svg className={`art ${variant}`} viewBox="0 0 400 300" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ad91ff" />
          <stop offset="1" stopColor="#48d7e9" />
        </linearGradient>
        <pattern id={grid} width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0v25" stroke="#a4b4ff" opacity=".13" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#${grid})`} />
      <g stroke={`url(#${grad})`}>
        <circle className="art-ring" cx="200" cy="150" r="106" strokeDasharray="3 7" opacity=".55" />
        {orbits.map((angle) => (
          <ellipse
            key={angle}
            cx="200"
            cy="150"
            rx="150"
            ry="52"
            transform={`rotate(${angle} 200 150)`}
            opacity=".7"
          />
        ))}
        {/* Skill bubbles are drawn first so they pass behind the brain. */}
        {animated &&
          orbits.map((angle, i) => {
            // Deal the skills out across the orbits, evenly spaced along each one.
            const onOrbit = known.filter((_, s) => s % orbits.length === i);
            const dur = 10 + i * 2.5;
            return (
              <g key={angle} transform={`rotate(${angle} 200 150)`} strokeWidth="2">
                {onOrbit.map((skill, j) => {
                  const fraction = j / onOrbit.length + i * 0.13;
                  return (
                    <g
                      key={skill}
                      className="art-skill"
                      transform={reducedMotion ? orbitPoint(fraction) : undefined}
                    >
                      {!reducedMotion && (
                        <animateMotion
                          path={ORBIT_PATH}
                          dur={`${dur}s`}
                          begin={`-${(fraction * dur).toFixed(2)}s`}
                          repeatCount="indefinite"
                        />
                      )}
                      {/* Undo the orbit's tilt so the logo stays upright. */}
                      <g transform={`rotate(${-angle})`}>
                        {/* Soft halo drawn as a ring: a CSS filter would blur the logo. */}
                        <circle r="19" stroke="#7c6cf0" strokeWidth="3" opacity=".25" />
                        <circle r="17" fill="#ffffff" />
                        <SkillMark skill={skill} />
                      </g>
                    </g>
                  );
                })}
              </g>
            );
          })}
        {/* Brain: organic folds on the left half, circuit traces on the right. */}
        <g className="art-brain" strokeWidth="2.5">
          {/* Filled silhouettes of the two hemispheres */}
          <path
            d="M200 92a22 22 0 0 0-40 6a22 22 0 0 0-24 26a24 24 0 0 0-6 40a22 22 0 0 0 16 32a32 32 0 0 0 54 10z"
            fill="#1e2549"
          />
          <path
            d="M200 92a22 22 0 0 1 40 6a22 22 0 0 1 24 26a24 24 0 0 1 6 40a22 22 0 0 1-16 32a32 32 0 0 1-54 10z"
            fill="#1e2549"
          />
          {/* Left: folds */}
          <path
            d="M176 96c-2 14 6 22 24 22M138 128c12-4 22 2 24 14M132 160c14-6 28 0 30 14c1 8-4 14-10 16M200 150c-12 0-18 6-18 14M168 200c-2-12 6-20 16-20"
            strokeWidth="2"
          />
          {/* Right: circuit traces ending in nodes */}
          <path d="M200 112h16l8-8h8M200 132h46M200 150h20l10 10h22M200 172h16l10 10h14" strokeWidth="2" />
          <g fill="#1e2549" strokeWidth="2">
            <circle cx="236" cy="104" r="4" />
            <circle cx="250" cy="132" r="4" />
            <circle cx="256" cy="160" r="4" />
            <circle cx="244" cy="182" r="4" />
          </g>
        </g>
      </g>
      <g fill="#b39aff">
        <circle className="art-dot" cx="66" cy="112" r="5" />
        <circle className="art-dot" cx="304" cy="219" r="4" />
      </g>
      <g fill="#58d8ed">
        <circle className="art-dot" cx="319" cy="86" r="5" />
        <circle className="art-dot" cx="93" cy="211" r="4" />
      </g>
    </svg>
  );
}
