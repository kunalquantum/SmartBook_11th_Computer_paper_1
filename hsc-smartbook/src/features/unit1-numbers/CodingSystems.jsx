import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input } from '../../components/ui/Field';
import { ResultBox } from '../../components/ui/Display';
import styles from './unit1.module.css';

const CODING_SYSTEMS = [
  { name: 'ASCII',   desc: '7-bit standard (128 chars). Used in all modern computing and the internet.' },
  { name: 'EBCDIC',  desc: '8-bit IBM mainframe code (256 chars). Used in legacy enterprise systems.' },
  { name: 'BCD',     desc: 'Binary Coded Decimal — each decimal digit encoded as a separate 4-bit group.' },
];

export default function CodingSystems({ color }) {
  const [char, setChar] = useState('A');

  const c      = (char[0] || 'A');
  const code   = c.charCodeAt(0);
  const binary = code.toString(2).padStart(8, '0');
  const hex    = code.toString(16).toUpperCase().padStart(2, '0');
  const bcd    = code
    .toString(10)
    .split('')
    .map(d => parseInt(d).toString(2).padStart(4, '0'))
    .join(' ');

  return (
    <SimCard
      icon="🔡"
      title="Coding Systems"
      subtitle="ASCII, EBCDIC and BCD — how characters and numbers map to binary codes inside a computer"
      color={color}
    >
      <div style={{ marginBottom: 20 }}>
        <Input
          label="Type any character"
          value={char}
          onChange={v => setChar(v.slice(-1) || 'A')}
          style={{ width: 120 }}
        />
      </div>

      <div className={styles.resultRow}>
        <ResultBox label="ASCII / Unicode Decimal" value={code}          color={color}      />
        <ResultBox label="Hexadecimal"             value={'0x' + hex}    color="#ff7b54"    />
      </div>

      <div style={{ display: 'grid', gap: 10, marginBottom: 18 }}>
        <div style={{ background: 'var(--bg)', border: `1px solid color-mix(in srgb, ${color} 30%, transparent)`, borderRadius: 'var(--radius-md)', padding: '14px 18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, color, letterSpacing: 5 }}>{binary}</div>
          <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 5, letterSpacing: 1.5, textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
            8-bit Binary (ASCII)
          </div>
        </div>
        <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: '14px 18px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, color: 'var(--c3)', letterSpacing: 5 }}>{bcd}</div>
          <div style={{ fontSize: 10, color: 'var(--text2)', marginTop: 5, letterSpacing: 1.5, textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
            BCD — each decimal digit as 4 bits
          </div>
        </div>
      </div>

      <div className={styles.codingGrid}>
        {CODING_SYSTEMS.map(sys => (
          <div key={sys.name} className={styles.codingCard}>
            <div className={styles.codingCardTitle} style={{ color }}>{sys.name}</div>
            <div className={styles.codingCardDesc}>{sys.desc}</div>
          </div>
        ))}
      </div>
    </SimCard>
  );
}
