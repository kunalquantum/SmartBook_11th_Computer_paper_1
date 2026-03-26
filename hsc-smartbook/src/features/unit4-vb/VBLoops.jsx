import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input } from '../../components/ui/Field';
import { MonoBlock, InfoBox } from '../../components/ui/Display';
import styles from './unit4.module.css';

const LOOPS = ['For...Next', 'Do While...Loop', 'Do Until...Loop', 'For Each'];

export default function VBLoops({ color }) {
  const [loop, setLoop]   = useState('For...Next');
  const [start, setStart] = useState('1');
  const [end,   setEnd]   = useState('10');
  const [step,  setStep]  = useState('1');

  const s = parseInt(start) || 1;
  const e = parseInt(end)   || 10;
  const st= parseInt(step)  || 1;
  const items = [];
  if (st > 0) for (let i = s; i <= e && items.length < 20; i += st) items.push(i);
  if (st < 0) for (let i = s; i >= e && items.length < 20; i += st) items.push(i);

  const codeMap = {
    'For...Next':
`For i = ${s} To ${e} Step ${st}\n  Debug.Print i\nNext i`,
    'Do While...Loop':
`Dim i As Integer\ni = ${s}\nDo While i <= ${e}\n  Debug.Print i\n  i = i + ${st}\nLoop`,
    'Do Until...Loop':
`Dim i As Integer\ni = ${s}\nDo Until i > ${e}\n  Debug.Print i\n  i = i + ${st}\nLoop`,
    'For Each':
`Dim item As Variant\nFor Each item In myArray\n  Debug.Print item\nNext item`,
  };

  return (
    <SimCard icon="🔁" title="VB Loop Statements" subtitle="For...Next, Do While, Do Until, For Each — visualize iterations and VB syntax" color={color}>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
        <Input label="Start" value={start} onChange={setStart} type="number" style={{ width: 80 }} />
        <Input label="End"   value={end}   onChange={setEnd}   type="number" style={{ width: 80 }} />
        <Input label="Step"  value={step}  onChange={setStep}  type="number" style={{ width: 80 }} />
      </div>

      <div className={styles.loopTabBar}>
        {LOOPS.map(l => (
          <button key={l} className={`${styles.loopTab} ${loop === l ? styles.loopTabActive : ''}`} style={{ '--uc': color }} onClick={() => setLoop(l)}>
            {l}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>VB Code</p>
          <MonoBlock color="var(--text2)">{codeMap[loop]}</MonoBlock>
        </div>
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>
            Output ({items.length} iteration{items.length !== 1 ? 's' : ''})
          </p>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {loop === 'For Each' ? (
              ['Apple','Banana','Cherry','Date'].map((f, i) => (
                <div key={i} style={{ padding: '6px 10px', borderRadius: 7, fontFamily: 'var(--font-mono)', fontSize: 12, background: color + '18', border: `1px solid ${color}44`, color }}>{f}</div>
              ))
            ) : (
              items.map((x, i) => (
                <div key={i} style={{ width: 36, height: 36, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, background: color + '18', border: `1px solid ${color}44`, color }}>{x}</div>
              ))
            )}
            {items.length === 20 && <span style={{ color: 'var(--text3)', fontSize: 12, alignSelf: 'center' }}>…(truncated)</span>}
          </div>
        </div>
      </div>

      <InfoBox color={color} style={{ marginTop: 16 }}>
        💡 <strong>For...Next</strong> — best when iterations are known in advance.
        &nbsp;<strong>Do While</strong> — checks condition BEFORE each iteration.
        &nbsp;<strong>Do Until</strong> — loops UNTIL condition becomes True.
        &nbsp;<strong>For Each</strong> — iterates over all elements in a collection or array.
      </InfoBox>
    </SimCard>
  );
}
