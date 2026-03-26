import { useState, useCallback } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input } from '../../components/ui/Field';
import Button from '../../components/ui/Button';
import styles from './unit2.module.css';

const DEFAULT_ARR = [14, 27, 3, 56, 8, 42, 19, 31, 65, 7];

export default function LinearSearch({ color }) {
  const [target,  setTarget]  = useState('42');
  const [current, setCurrent] = useState(-1);
  const [found,   setFound]   = useState(null);   // index or -1
  const [running, setRunning] = useState(false);
  const [comps,   setComps]   = useState(0);

  const reset = useCallback(() => {
    setCurrent(-1); setFound(null); setRunning(false); setComps(0);
  }, []);

  const search = useCallback(async () => {
    reset();
    setRunning(true);
    const t = parseInt(target);
    for (let i = 0; i < DEFAULT_ARR.length; i++) {
      setCurrent(i);
      setComps(i + 1);
      await new Promise(r => setTimeout(r, 550));
      if (DEFAULT_ARR[i] === t) { setFound(i); setRunning(false); return; }
    }
    setFound(-1);
    setRunning(false);
    setCurrent(-1);
  }, [target, reset]);

  return (
    <SimCard
      icon="🔍"
      title="Linear Search Simulator"
      subtitle="Watch sequential comparison — element by element — through the array in real time"
      color={color}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 20 }}>
        <Input label="Search for value" value={target} onChange={setTarget} type="number" style={{ width: 130 }} />
        <Button color={color} onClick={search} disabled={running}>▶ Start Search</Button>
        <Button color="var(--text2)" variant="outline" onClick={reset} disabled={running}>↺ Reset</Button>
      </div>

      <div className={styles.arrayWrap}>
        {DEFAULT_ARR.map((val, i) => {
          const isCurrent = current === i;
          const isFound   = found   === i;
          const isPast    = current > i && found === null;
          let cellColor   = 'var(--border)';
          let bg          = 'var(--bg3)';
          let textColor   = 'var(--text2)';
          if (isFound)   { cellColor = '#34d399'; bg = '#34d39920'; textColor = '#34d399'; }
          else if (isCurrent) { cellColor = color; bg = color + '22'; textColor = color; }
          else if (isPast)    { cellColor = 'var(--text3)'; bg = 'var(--bg)'; textColor = 'var(--text3)'; }

          return (
            <div key={i} className={styles.arrayCell}>
              <div className={styles.cellBox} style={{ borderColor: cellColor, background: bg, color: textColor, transform: isCurrent ? 'scale(1.18)' : 'scale(1)' }}>
                {val}
              </div>
              <span className={styles.cellIdx}>[{i}]</span>
            </div>
          );
        })}
      </div>

      {/* Status */}
      {running && current >= 0 && found === null && (
        <div className={styles.statusBar} style={{ background: color + '15', color, border: `1px solid ${color}44` }}>
          Comparing arr[{current}] = {DEFAULT_ARR[current]} with {target}…
        </div>
      )}
      {found !== null && (
        <div className={styles.statusBar} style={{ background: found >= 0 ? '#34d39918' : '#ff7b5418', color: found >= 0 ? '#34d399' : '#ff7b54', border: `1px solid ${found >= 0 ? '#34d39944' : '#ff7b5444'}` }}>
          {found >= 0
            ? `✓ Found ${target} at index [${found}] after ${comps} comparison${comps !== 1 ? 's' : ''}.`
            : `✗ ${target} not found. All ${DEFAULT_ARR.length} elements searched.`}
        </div>
      )}

      <div style={{ marginTop: 12, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', lineHeight: 1.8 }}>
        Time Complexity: O(n) best/average/worst &nbsp;·&nbsp; Space: O(1)
      </div>
    </SimCard>
  );
}
