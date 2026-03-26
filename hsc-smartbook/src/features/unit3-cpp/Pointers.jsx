import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input } from '../../components/ui/Field';
import { InfoBox } from '../../components/ui/Display';
import styles from './unit3.module.css';

const BASE_ADDR = 0x1000;

export default function Pointers({ color }) {
  const [value,  setValue]  = useState('42');
  const [callType, setCallType] = useState('value');

  const n       = parseInt(value) || 0;
  const addr    = BASE_ADDR.toString(16).toUpperCase();
  const pAddr   = (BASE_ADDR + 4).toString(16).toUpperCase();
  const pp_addr = (BASE_ADDR + 8).toString(16).toUpperCase();

  const memRows = [
    { label: 'int x',    address: `0x${addr}`,  stored: n,              color },
    { label: 'int *ptr', address: `0x${pAddr}`, stored: `&x = 0x${addr}`, color: '#ff7b54' },
    { label: '*ptr',     address: `→ 0x${addr}`,stored: `${n}  (dereference)`, color: 'var(--c3)' },
    { label: 'ptr + 1',  address: `0x${pp_addr}`,stored: `next int slot (+4 bytes)`, color: 'var(--text2)' },
  ];

  return (
    <SimCard
      icon="👉"
      title="Functions & Pointers"
      subtitle="Memory addresses, pointer dereferencing, arithmetic and call by value vs call by reference"
      color={color}
    >
      <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', marginBottom: 22 }}>
        <Input label="Variable x value" value={value} onChange={setValue} type="number" style={{ width: 140 }} />
      </div>

      <div className={styles.memGrid}>
        {/* Memory table */}
        <div className={styles.memCard} style={{ border: `1px solid ${color}33` }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Memory Layout</p>
          <div style={{ display: 'grid', gridTemplateColumns: '70px 1fr', gap: 4, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text3)', marginBottom: 8, padding: '0 10px' }}>
            <span>Variable</span><span>Address → Value</span>
          </div>
          {memRows.map((row, i) => (
            <div key={i} className={styles.memRow}>
              <span style={{ color: row.color, fontWeight: 700 }}>{row.label}</span>
              <span style={{ color: 'var(--text2)' }}>{row.address}</span>
              <span style={{ color: 'var(--text)' }}>{String(row.stored)}</span>
            </div>
          ))}
        </div>

        {/* Call by value vs reference */}
        <div className={styles.memCard} style={{ border: '1px solid var(--border)' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12, color: '#ff7b54' }}>Call by Value vs Reference</p>

          <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
            {['value', 'reference'].map(t => (
              <button key={t} onClick={() => setCallType(t)} style={{ padding: '7px 14px', borderRadius: 7, border: 'none', cursor: 'pointer', background: callType === t ? color + '22' : 'var(--bg3)', color: callType === t ? color : 'var(--text2)', fontFamily: 'var(--font-mono)', fontSize: 12, borderBottom: `2px solid ${callType === t ? color : 'transparent'}`, transition: 'all .18s' }}>
                {t}
              </button>
            ))}
          </div>

          {callType === 'value' ? (
            <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text2)', lineHeight: 2, background: 'var(--bg)', padding: '12px 14px', borderRadius: 8, border: '1px solid var(--border)' }}>
              <span style={{ color: '#ff7b54' }}>void</span> increment(<span style={{ color: '#fbbf24' }}>int x</span>) {'{\n'}
              {'  '}x = x + 1;  <span style={{ color: 'var(--text3)' }}>// local copy</span>{'\n'}
              {'}'}{'\n\n'}
              int main() {'{\n'}
              {'  int x = '}<span style={{ color }}>{n}</span>;{'\n'}
              {'  increment(x);\n'}
              {'  // x is STILL '}<span style={{ color: '#ff7b54' }}>{n}</span> ← unchanged{'\n'}
              {'}'}
            </pre>
          ) : (
            <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text2)', lineHeight: 2, background: 'var(--bg)', padding: '12px 14px', borderRadius: 8, border: '1px solid var(--border)' }}>
              <span style={{ color: '#34d399' }}>void</span> increment(<span style={{ color: '#fbbf24' }}>int &x</span>) {'{\n'}
              {'  '}x = x + 1;  <span style={{ color: 'var(--text3)' }}>// original!</span>{'\n'}
              {'}'}{'\n\n'}
              int main() {'{\n'}
              {'  int x = '}<span style={{ color }}>{n}</span>;{'\n'}
              {'  increment(x);\n'}
              {'  // x is NOW '}<span style={{ color: '#34d399' }}>{n + 1}</span> ✓ modified{'\n'}
              {'}'}
            </pre>
          )}
        </div>
      </div>

      <InfoBox color={color}>
        💡 <strong>Pointer Arithmetic:</strong> ptr++ advances by <code>sizeof(int)</code> = 4 bytes.
        &nbsp;So ptr at 0x{addr} → ptr+1 at 0x{pp_addr}.
        &nbsp;Arrays use this internally to access consecutive elements.
      </InfoBox>
    </SimCard>
  );
}
