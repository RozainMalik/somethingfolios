// Small schematic SVGs, one per project. Drawn with currentColor + .fig-accent.

function RiscV() {
  const cells = Array.from({ length: 32 }, (_, i) => i);
  const hot = new Set([1, 2, 10, 11, 17]);
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label="Register file x0 to x31">
      <text x="12" y="20" className="fig-mono">REG FILE · RV32I</text>
      {cells.map((i) => {
        const col = i % 8, row = Math.floor(i / 8);
        const x = 12 + col * 37, y = 34 + row * 34;
        return (
          <g key={i}>
            <rect x={x} y={y} width="33" height="28" className={hot.has(i) ? "fig-hot" : "fig-cell"} />
            <text x={x + 16.5} y={y + 18} textAnchor="middle" className="fig-mono fig-sm">x{i}</text>
          </g>
        );
      })}
      <text x="308" y="20" textAnchor="end" className="fig-mono fig-accent-t">pc=0x0040</text>
    </svg>
  );
}

function Xv6() {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label="System call crossing from user space into kernel">
      <rect x="12" y="22" width="296" height="46" className="fig-cell" />
      <text x="24" y="50" className="fig-mono">user space</text>
      <line x1="12" y1="92" x2="308" y2="92" className="fig-dash" />
      <text x="304" y="86" textAnchor="end" className="fig-mono fig-sm">trap · ecall</text>
      <rect x="12" y="116" width="296" height="46" className="fig-cell" />
      <text x="24" y="144" className="fig-mono">kernel</text>
      <path d="M212 50 V120" className="fig-arrow" markerEnd="url(#ah)" />
      <rect x="160" y="126" width="104" height="26" className="fig-hot" />
      <text x="212" y="143" textAnchor="middle" className="fig-mono fig-sm">sys_custom()</text>
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10z" className="fig-accent" />
        </marker>
      </defs>
    </svg>
  );
}

function Signal() {
  const bits = [1, 0, 1, 1, 0, 0, 1, 0];
  const w = 36, hi = 58, lo = 98;
  let d = `M14 ${bits[0] ? hi : lo}`;
  bits.forEach((b, i) => {
    const y = b ? hi : lo, x = 14 + i * w;
    d += ` V${y} H${x + w}`;
  });
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label="NRZ encoded waveform">
      <text x="12" y="20" className="fig-mono">NRZ-L · 8 bit</text>
      {bits.map((b, i) => (
        <text key={i} x={14 + i * w + w / 2} y="44" textAnchor="middle" className="fig-mono fig-sm">{b}</text>
      ))}
      {bits.map((_, i) => (
        <line key={i} x1={14 + i * w} y1="50" x2={14 + i * w} y2="150" className="fig-grid" />
      ))}
      <path d={d} className="fig-wave" />
      <path d="M14 130 q9 -18 18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0 t18 0" className="fig-thin" />
      <text x="308" y="168" textAnchor="end" className="fig-mono fig-sm">carrier</text>
    </svg>
  );
}

function Network() {
  const nodes = [[40, 60], [120, 40], [200, 70], [280, 50], [80, 140], [170, 140], [260, 135]];
  const edges = [[0, 1], [1, 2], [2, 3], [0, 4], [4, 5], [5, 6], [2, 5], [3, 6]];
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label="Network topology with a collision">
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className="fig-edge" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 9} y={y - 9} width="18" height="18" className={i === 5 ? "fig-hot" : "fig-cell"} />
          <text x={x} y={y + 4} textAnchor="middle" className="fig-mono fig-sm">{String.fromCharCode(65 + i)}</text>
        </g>
      ))}
      <text x="170" y="170" textAnchor="middle" className="fig-mono fig-accent-t">✕ collision at F</text>
      <text x="12" y="20" className="fig-mono">L1 / L2 · CSMA/CD</text>
    </svg>
  );
}

const map = { riscv: RiscV, xv6: Xv6, signal: Signal, network: Network };

export default function Figure({ kind }) {
  const C = map[kind];
  return C ? <C /> : null;
}
