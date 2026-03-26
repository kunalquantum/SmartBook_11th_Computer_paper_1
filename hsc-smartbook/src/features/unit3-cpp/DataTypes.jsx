import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input } from '../../components/ui/Field';
import styles from './unit3.module.css';

const TYPES = [
  { name: 'int',    bytes: 4, range: '−2,147,483,648 to 2,147,483,647',   cast: v => Math.trunc(Number(v)) },
  { name: 'float',  bytes: 4, range: '±3.4×10³⁸ (6-7 significant digits)', cast: v => parseFloat(Number(v).toFixed(6)) },
  { name: 'double', bytes: 8, range: '±1.7×10³⁰⁸ (15 significant digits)', cast: v => parseFloat(Number(v).toFixed(12)) },
  { name: 'char',   bytes: 1, range: '0 to 127 (ASCII)',                    cast: v => { const n = Math.trunc(Number(v)) & 127; return `'${String.fromCharCode(n)}' (${n})`; } },
  { name: 'bool',   bytes: 1, range: 'true (1) or false (0)',               cast: v => (Number(v) !== 0 ? 'true (1)' : 'false (0)') },
  { name: 'long',   bytes: 8, range: '−9.2×10¹⁸ to 9.2×10¹⁸',            cast: v => Math.trunc(Number(v)) },
];

export default function DataTypes({ color }) {
  const [value, setValue] = useState('65');

  return (
    <SimCard
      icon="📦"
      title="C++ Data Types Explorer"
      subtitle="Enter any value and see how it is stored in every C++ primitive data type simultaneously"
      color={color}
    >
      <div style={{ marginBottom: 24 }}>
        <Input label="Enter a value" value={value} onChange={setValue} style={{ width: 200 }} />
      </div>

      <div className={styles.typesGrid}>
        {TYPES.map(t => {
          let casted;
          try { casted = String(t.cast(value)); } catch { casted = 'overflow'; }
          return (
            <div key={t.name} className={styles.typeCard} style={{ '--uc': color }}>
              <div className={styles.typeName}>{t.name}</div>
              <div className={styles.typeValue}>{casted}</div>
              <div className={styles.typeMeta}>
                <span>{t.bytes} byte{t.bytes > 1 ? 's' : ''}</span>
                <span className={styles.typeRange}>{t.range}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: 18, fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text2)', lineHeight: 1.9 }}>
        💡 Try 65 → char gives 'A' &nbsp;|&nbsp; Try 3.14 → int truncates to 3 &nbsp;|&nbsp; Try 0 → bool gives false
      </div>
    </SimCard>
  );
}
