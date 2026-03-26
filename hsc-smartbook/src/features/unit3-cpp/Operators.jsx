import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input } from '../../components/ui/Field';
import styles from './unit3.module.css';

const OP_GROUPS = [
  {
    cat: 'Arithmetic', color: 'var(--c3)',
    ops: [
      { sym: 'a + b',  name: 'Addition',       fn: (a,b) => a+b },
      { sym: 'a - b',  name: 'Subtraction',     fn: (a,b) => a-b },
      { sym: 'a * b',  name: 'Multiplication',  fn: (a,b) => a*b },
      { sym: 'a / b',  name: 'Division',        fn: (a,b) => b !== 0 ? (a/b).toFixed(4) : 'DIV/0' },
      { sym: 'a % b',  name: 'Modulus',         fn: (a,b) => b !== 0 ? a%b : 'DIV/0' },
    ],
  },
  {
    cat: 'Relational', color: '#00e5ff',
    ops: [
      { sym: 'a == b', name: 'Equal',         fn: (a,b) => String(a===b) },
      { sym: 'a != b', name: 'Not Equal',     fn: (a,b) => String(a!==b) },
      { sym: 'a < b',  name: 'Less Than',     fn: (a,b) => String(a<b)  },
      { sym: 'a > b',  name: 'Greater Than',  fn: (a,b) => String(a>b)  },
      { sym: 'a <= b', name: 'Less/Equal',    fn: (a,b) => String(a<=b) },
      { sym: 'a >= b', name: 'Greater/Equal', fn: (a,b) => String(a>=b) },
    ],
  },
  {
    cat: 'Bitwise', color: '#ff7b54',
    ops: [
      { sym: 'a & b',  name: 'AND',         fn: (a,b) => `${a&b} (${(a&b).toString(2)})` },
      { sym: 'a | b',  name: 'OR',          fn: (a,b) => `${a|b} (${(a|b).toString(2)})` },
      { sym: 'a ^ b',  name: 'XOR',         fn: (a,b) => `${a^b} (${(a^b).toString(2)})` },
      { sym: 'a << b', name: 'Left Shift',  fn: (a,b) => `${a<<b}` },
      { sym: 'a >> b', name: 'Right Shift', fn: (a,b) => `${a>>b}` },
    ],
  },
];

export default function Operators({ color }) {
  const [a, setA] = useState('10');
  const [b, setB] = useState('3');
  const na = parseInt(a) || 0;
  const nb = parseInt(b) || 0;

  return (
    <SimCard icon="🔧" title="Operators Playground" subtitle="Change a and b — all operator results update instantly across Arithmetic, Relational and Bitwise categories" color={color}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', marginBottom: 22, flexWrap: 'wrap' }}>
        <Input label="a =" value={a} onChange={setA} type="number" style={{ width: 100 }} />
        <Input label="b =" value={b} onChange={setB} type="number" style={{ width: 100 }} />
        <div style={{ paddingBottom: 10, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', lineHeight: 1.9 }}>
          a = {na.toString(2).padStart(8,'0')}₂<br />
          b = {nb.toString(2).padStart(8,'0')}₂
        </div>
      </div>

      {OP_GROUPS.map(g => (
        <div key={g.cat} className={styles.opSection}>
          <p className={styles.opSectionLabel} style={{ color: g.color }}>{g.cat}</p>
          <div className={styles.opGrid}>
            {g.ops.map(op => {
              let res; try { res = String(op.fn(na, nb)); } catch { res = 'err'; }
              return (
                <div key={op.sym} className={styles.opCard} style={{ '--uc': g.color }}>
                  <div className={styles.opSym}>{op.sym}</div>
                  <div className={styles.opResult}>{res}</div>
                  <div className={styles.opName}>{op.name}</div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </SimCard>
  );
}
