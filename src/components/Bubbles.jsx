// Decorative pulsing dots behind the whole page, matching the ones in the hero art.
// Each entry: [left %, top %, size px, animation delay s].
const BUBBLES = [
  [4, 12, 10, 0],
  [12, 58, 8, -1.2],
  [9, 86, 12, -2.6],
  [22, 30, 6, -0.7],
  [27, 74, 10, -1.9],
  [36, 8, 8, -3.1],
  [41, 48, 6, -0.4],
  [47, 90, 10, -2.2],
  [55, 22, 12, -1.5],
  [60, 64, 8, -2.9],
  [68, 40, 6, -0.9],
  [72, 82, 10, -3.4],
  [79, 14, 8, -1.7],
  [84, 56, 12, -0.2],
  [90, 30, 6, -2.4],
  [94, 76, 10, -1.1],
  [97, 6, 8, -3.7],
  [50, 4, 6, -2.0],
];

export default function Bubbles() {
  return (
    <div className="bubbles" aria-hidden="true">
      {BUBBLES.map(([left, top, size, delay], i) => (
        <span
          key={i}
          className={i % 2 ? 'cyan' : 'violet'}
          style={{
            left: `${left}%`,
            top: `${top}%`,
            width: size,
            height: size,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
