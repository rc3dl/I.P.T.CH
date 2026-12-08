/** Corona de laurel decorativa (no sustituye la insignia institucional original). */
export function LaurelMark({ className }: { className?: string }) {
  const leaves = Array.from({ length: 11 }, (_, i) => 94 + i * 13.5);
  const leaf = (a: number, side: 1 | -1, k: number) => {
    const rad = (a * Math.PI) / 180;
    const x = 27 + side * 23 * Math.cos(rad) * -1;
    const y = 34 + 24 * Math.sin(rad);
    const rot = side * (a - 78) - 90 + (k % 2 ? 24 : -24) * side;
    return <ellipse key={side + "-" + a} cx={x} cy={y} rx="2.5" ry="6.2" transform={`rotate(${rot} ${x} ${y})`} />;
  };
  return (
    <svg className={className} viewBox="0 0 54 62" aria-hidden="true" focusable="false" fill="currentColor">
      {leaves.map((a, k) => leaf(a, 1, k))}
      {leaves.map((a, k) => leaf(a, -1, k))}
      <path d="M27 58 C21 56 12 48 9 36 M27 58 C33 56 42 48 45 36" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M22 60 L32 60" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}
