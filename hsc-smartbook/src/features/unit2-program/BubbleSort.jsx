import { useState, useCallback } from 'react';
import SimCard from '../../components/ui/SimCard';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import styles from './unit2.module.css';

const INIT = [64, 34, 25, 12, 22, 11, 90, 45];

export default function BubbleSort({ color }) {
  const [arr,       setArr]       = useState([...INIT]);
  const [highlights,setHighlights]= useState([]);
  const [sorted,    setSorted]    = useState(new Set());
  const [running,   setRunning]   = useState(false);
  const [passInfo,  setPassInfo]  = useState('');

  const reset = useCallback(() => {
    setArr([...INIT]); setHighlights([]); setSorted(new Set()); setRunning(false); setPassInfo('');
  }, []);

  const animate = useCallback(async () => {
    setRunning(true);
    let a = [...INIT]; setArr([...a]);
    const n = a.length;
    const done = new Set();
    for (let i = 0; i < n - 1; i++) {
      setPassInfo(`Pass ${i + 1} / ${n - 1}`);
      for (let j = 0; j < n - 1 - i; j++) {
        setHighlights([j, j + 1]);
        await new Promise(r => setTimeout(r, 380));
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          setArr([...a]);
          await new Promise(r => setTimeout(r, 200));
        }
      }
      done.add(n - 1 - i);
      setSorted(new Set(done));
    }
    done.add(0);
    setSorted(new Set(done));
    setHighlights([]);
    setRunning(false);
    setPassInfo('Sorted ✓');
  }, []);

  const maxVal = Math.max(...arr);

  return (
    <SimCard
      icon="📊"
      title="Bubble Sort Visualizer"
      subtitle="Watch adjacent elements swap pass-by-pass until the array is fully sorted"
      color={color}
    >
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 20 }}>
        <Button color={color} onClick={animate} disabled={running}>▶ Animate</Button>
        <Button color="var(--text2)" variant="outline" onClick={reset} disabled={running}>↺ Reset</Button>
        {passInfo && <Badge color={color}>{passInfo}</Badge>}
      </div>

      {/* Bar chart */}
      <div className={styles.barsWrap}>
        {arr.map((val, i) => {
          const isActive = highlights.includes(i);
          const isSorted = sorted.has(i);
          const barColor = isSorted ? '#34d399' : isActive ? color : 'var(--border2)';
          return (
            <div key={i} className={styles.bar}>
              <span className={styles.barVal} style={{ color: isActive ? color : isSorted ? '#34d399' : 'var(--text3)' }}>{val}</span>
              <div
                className={styles.barFill}
                style={{ height: `${(val / maxVal) * 115}px`, background: barColor, border: `1px solid ${barColor}`, opacity: isSorted ? .75 : 1 }}
              />
            </div>
          );
        })}
      </div>

      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', background: 'var(--bg3)', padding: '9px 14px', borderRadius: 'var(--radius-sm)' }}>
        Time: O(n²) &nbsp;·&nbsp; Space: O(1) &nbsp;·&nbsp; Stable: Yes &nbsp;·&nbsp; Adaptive: Yes
      </div>
    </SimCard>
  );
}
