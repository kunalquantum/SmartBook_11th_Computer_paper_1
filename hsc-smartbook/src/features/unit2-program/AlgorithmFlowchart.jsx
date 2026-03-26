import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { InfoBox } from '../../components/ui/Display';

const EXAMPLES = [
  {
    name: 'Sum of N numbers',
    pseudo: `START
  INPUT n
  SET sum = 0, i = 1
  WHILE i <= n DO
    sum = sum + i
    i = i + 1
  END WHILE
  PRINT sum
STOP`,
    shapes: [
      { type: 'oval',    text: 'START' },
      { type: 'para',    text: 'INPUT n' },
      { type: 'process', text: 'sum=0, i=1' },
      { type: 'diamond', text: 'i ≤ n ?' },
      { type: 'process', text: 'sum = sum + i\ni = i + 1' },
      { type: 'para',    text: 'PRINT sum' },
      { type: 'oval',    text: 'STOP' },
    ],
  },
  {
    name: 'Find Largest of 3',
    pseudo: `START
  INPUT a, b, c
  IF a > b AND a > c THEN
    PRINT a, "is largest"
  ELSE IF b > c THEN
    PRINT b, "is largest"
  ELSE
    PRINT c, "is largest"
  END IF
STOP`,
    shapes: [
      { type: 'oval',    text: 'START' },
      { type: 'para',    text: 'INPUT a, b, c' },
      { type: 'diamond', text: 'a>b AND a>c?' },
      { type: 'diamond', text: 'b > c ?' },
      { type: 'para',    text: 'PRINT a' },
      { type: 'para',    text: 'PRINT b' },
      { type: 'para',    text: 'PRINT c' },
      { type: 'oval',    text: 'STOP' },
    ],
  },
];

const SHAPE_STYLE = {
  oval:    { borderRadius: '50%', background: '#00e5ff22', border: '2px solid #00e5ff', width: 110, height: 46 },
  process: { borderRadius: 6,     background: '#a78bfa22', border: '2px solid #a78bfa', width: 140, height: 46 },
  diamond: { borderRadius: 4,     background: '#fbbf2422', border: '2px solid #fbbf24', width: 150, height: 50, transform: 'rotate(0deg)' },
  para:    { borderRadius: 4,     background: '#34d39922', border: '2px solid #34d399', width: 140, height: 46, clipPath: 'polygon(8% 0%,100% 0%,92% 100%,0% 100%)' },
};
const SHAPE_COLOR = { oval: '#00e5ff', process: '#a78bfa', diamond: '#fbbf24', para: '#34d399' };

export default function AlgorithmFlowchart({ color }) {
  const [active, setActive] = useState(0);
  const ex = EXAMPLES[active];

  return (
    <SimCard icon="📐" title="Algorithm & Flowchart" subtitle="Pseudocode alongside flowchart shapes — understand the mapping between logic and symbols" color={color}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {EXAMPLES.map((e, i) => (
          <button key={i} onClick={() => setActive(i)} style={{ padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', background: active === i ? color + '22' : 'var(--bg3)', color: active === i ? color : 'var(--text2)', fontFamily: 'var(--font-sans)', fontSize: 13, borderBottom: `2px solid ${active === i ? color : 'transparent'}`, transition: 'all .18s' }}>{e.name}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Pseudocode */}
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>Pseudocode</p>
          <pre style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '16px 18px', fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 2, color: 'var(--text)', overflow: 'auto' }}>
            {ex.pseudo}
          </pre>
        </div>

        {/* Flowchart shapes legend */}
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>Flowchart Nodes</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ex.shapes.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ ...SHAPE_STYLE[s.type], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontFamily: 'var(--font-mono)', color: SHAPE_COLOR[s.type], flexShrink: 0, textAlign: 'center', lineHeight: 1.3 }}>
                  {s.text}
                </div>
                <span style={{ fontSize: 11, color: 'var(--text2)', textTransform: 'capitalize' }}>{s.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <InfoBox color={color} style={{ marginTop: 16 }}>
        📌 Flowchart shapes: <strong>Oval</strong> = Start/Stop · <strong>Rectangle</strong> = Process · <strong>Diamond</strong> = Decision · <strong>Parallelogram</strong> = Input/Output · <strong>Arrow</strong> = Flow direction
      </InfoBox>
    </SimCard>
  );
}
