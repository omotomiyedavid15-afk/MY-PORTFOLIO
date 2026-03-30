// Classic Space Invader pixel art in CSS
const PIXELS = [
  0,0,1,0,0,0,0,0,1,0,0,
  0,0,0,1,0,0,0,1,0,0,0,
  0,0,1,1,1,1,1,1,1,0,0,
  0,1,1,0,1,1,1,0,1,1,0,
  1,1,1,1,1,1,1,1,1,1,1,
  1,0,1,1,1,1,1,1,1,0,1,
  1,0,1,0,0,0,0,0,1,0,1,
  0,0,0,1,1,0,1,1,0,0,0,
];

export function PixelInvader({ size = 6 }: { size?: number }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(11, ${size}px)`,
        gridTemplateRows: `repeat(8, ${size}px)`,
        gap: '1px',
      }}
      aria-hidden="true"
    >
      {PIXELS.map((on, i) => (
        <div
          key={i}
          style={{
            background: on ? 'hsl(18 80% 57%)' : 'transparent',
            borderRadius: '1px',
          }}
        />
      ))}
    </div>
  );
}
