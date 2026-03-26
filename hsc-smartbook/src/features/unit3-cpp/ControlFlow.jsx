import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input } from '../../components/ui/Field';
import styles from './unit3.module.css';

const TABS = ['if-else', 'switch-case', 'for loop', 'while loop', 'do-while'];

export default function ControlFlow({ color }) {
  const [tab, setTab] = useState('if-else');
  const [val, setVal] = useState('15');
  const n = parseInt(val) || 0;

  /* ── if-else result ── */
  const ifResult = (() => {
    if (n > 100)  return { branch: 'n > 100',   out: 'Large number',    c: '#ff7b54' };
    if (n > 50)   return { branch: 'n > 50',    out: 'Medium number',   c: '#fbbf24' };
    if (n > 0)    return { branch: 'n > 0',     out: 'Small positive',  c: '#34d399' };
    if (n === 0)  return { branch: 'n == 0',    out: 'Zero',            c: 'var(--c3)' };
    return              { branch: 'else',        out: 'Negative number', c: '#ff7b54' };
  })();

  /* ── switch result ── */
  const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const switchOut = `${dayNames[((n % 7) + 7) % 7]}  (${n} % 7 = ${((n % 7) + 7) % 7})`;

  /* ── for-loop output ── */
  const forItems = Array.from({ length: Math.min(Math.abs(n), 15) }, (_, i) => i + 1);

  /* ── while output ── */
  let whileSteps = [], wn = Math.abs(n) || 8;
  while (wn > 1 && whileSteps.length < 16) { whileSteps.push(wn); wn = wn % 2 === 0 ? wn / 2 : wn * 3 + 1; }
  whileSteps.push(1);

  return (
    <SimCard icon="🔀" title="Control Flow Simulator" subtitle="if-else · switch-case · for · while · do-while — live output as you type" color={color}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 20 }}>
        <Input label="Input n" value={val} onChange={setVal} type="number" style={{ width: 110 }} />
        <div className={styles.cfTabBar}>
          {TABS.map(t => (
            <button key={t} className={`${styles.cfTab} ${tab === t ? styles.cfTabActive : ''}`} style={{ '--uc': color }} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
      </div>

      {tab === 'if-else' && (
        <div>
          <div className={styles.codePreview}>
            {[['if (n > 100)', 'n > 100'], ['else if (n > 50)', 'n > 50'], ['else if (n > 0)', 'n > 0'], ['else if (n == 0)', 'n == 0'], ['else', 'else']].map(([code, branch]) => (
              <div key={code} style={{ color: ifResult.branch === branch ? color : 'var(--text3)', background: ifResult.branch === branch ? color + '14' : 'transparent', borderRadius: 4, padding: '0 6px' }}>{code}</div>
            ))}
          </div>
          <div className={styles.cfOutput} style={{ background: ifResult.c + '18', border: `1px solid ${ifResult.c}44`, color: ifResult.c }}>
            ▶ Executes: "{ifResult.out}"
          </div>
        </div>
      )}

      {tab === 'switch-case' && (
        <div>
          <div className={styles.codePreview} style={{ color: 'var(--text2)' }}>
            switch (n % 7) {'{'}  case {((n%7)+7)%7}: ...  {'}'}
          </div>
          <div className={styles.cfOutput} style={{ background: color + '18', border: `1px solid ${color}44`, color }}>
            ▶ Matches case {((n%7)+7)%7}: → {switchOut}
          </div>
        </div>
      )}

      {tab === 'for loop' && (
        <div>
          <div className={styles.codePreview} style={{ color: 'var(--text2)' }}>
            for (int i=1; i&lt;={Math.min(Math.abs(n),15)}; i++) {'{ cout << i; }'}
          </div>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 10 }}>
            {forItems.map(x => (
              <div key={x} style={{ width: 36, height: 36, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, background: color + '18', border: `1px solid ${color}44`, color }}>{x}</div>
            ))}
          </div>
          <div style={{ marginTop: 8, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)' }}>Iterated {forItems.length} time{forItems.length !== 1 ? 's' : ''}</div>
        </div>
      )}

      {tab === 'while loop' && (
        <div>
          <div className={styles.codePreview} style={{ color: 'var(--text2)' }}>
            {'// Collatz Conjecture: while (n != 1)'}
            {'\n'}  if (n % 2 == 0): n = n/2 &nbsp; else: n = 3n+1
          </div>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 10 }}>
            {whileSteps.map((x, i) => (
              <div key={i} style={{ padding: '5px 10px', borderRadius: 7, fontFamily: 'var(--font-mono)', fontSize: 12, background: i === whileSteps.length - 1 ? '#34d39922' : color + '18', border: `1px solid ${i === whileSteps.length - 1 ? '#34d399' : color}44`, color: i === whileSteps.length - 1 ? '#34d399' : color }}>{x}</div>
            ))}
          </div>
        </div>
      )}

      {tab === 'do-while' && (
        <div>
          <div className={styles.codePreview} style={{ color: 'var(--text2)' }}>
            do {'{'}{'\n'}  cout &lt;&lt; i++;{'\n'}{'}'} while (i &lt;= {Math.min(Math.abs(n), 10)});
          </div>
          <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 10, lineHeight: 1.8 }}>
            💡 do-while executes the body <strong style={{ color }}>at least once</strong>, then checks the condition.
            Even if n=0, it runs once before checking.
          </div>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginTop: 10 }}>
            {Array.from({ length: Math.max(1, Math.min(Math.abs(n), 10)) }, (_, i) => i + 1).map(x => (
              <div key={x} style={{ width: 36, height: 36, borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-mono)', fontSize: 12, background: color + '18', border: `1px solid ${color}44`, color }}>{x}</div>
            ))}
          </div>
        </div>
      )}
    </SimCard>
  );
}
