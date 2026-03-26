import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input, Select } from '../../components/ui/Field';
import { InfoBox } from '../../components/ui/Display';
import styles from './unit1.module.css';

function BitDisplay({ label, value, color }) {
  return (
    <div className={styles.bitsWrap}>
      <div className={styles.bitsLabel}>{label}</div>
      <div className={styles.bitsRow}>
        {value.split('').map((bit, i) => (
          <div
            key={i}
            className={`${styles.bit} ${bit === '1' ? styles.bitOne : styles.bitZero}`}
            style={{ '--bit-color': color }}
          >
            {bit}
            <span className={styles.bitPos}>{value.length - 1 - i}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function calcComplements(raw, bits) {
  const padded = raw.padStart(bits, '0').slice(-bits);
  const ones   = padded.split('').map(b => (b === '0' ? '1' : '0')).join('');
  const arr    = ones.split('').map(Number);
  let carry = 1;
  for (let i = arr.length - 1; i >= 0; i--) {
    const s = arr[i] + carry;
    arr[i]  = s % 2;
    carry   = Math.floor(s / 2);
  }
  return { padded, ones, twos: arr.join('') };
}

export default function ComplementArithmetic({ color }) {
  const [num,  setNum]  = useState('0110');
  const [bits, setBits] = useState('8');

  const clean  = num.replace(/[^01]/g, '') || '0';
  const { padded, ones, twos } = calcComplements(clean, parseInt(bits));
  const orig     = parseInt(padded, 2);
  const twosVal  = parseInt(twos, 2);

  return (
    <SimCard
      icon="🔀"
      title="Complement Arithmetic"
      subtitle="Visualize 1's complement and 2's complement — the foundation of binary subtraction"
      color={color}
    >
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <Input
          label="Binary Number"
          value={num}
          onChange={v => setNum(v.replace(/[^01]/g, ''))}
          style={{ width: 160 }}
        />
        <Select
          label="Bit Width"
          value={bits}
          onChange={setBits}
          options={[{ value: '4', label: '4-bit' }, { value: '8', label: '8-bit' }, { value: '16', label: '16-bit' }]}
        />
      </div>

      <BitDisplay label={`Original  →  ${padded}₂ = ${orig}₁₀`}                          value={padded} color="var(--text2)" />
      <BitDisplay label="1's Complement  →  flip every bit"                                value={ones}   color="#ff7b54" />
      <BitDisplay label={`2's Complement  →  1's + 1  =  ${twosVal}₁₀  (represents −${orig})`} value={twos}   color={color} />

      <InfoBox color={color}>
        💡 <strong>Subtraction rule:</strong>&nbsp; A − B = A + (2's complement of B).
        Ignore the final carry bit.&nbsp;
        Example: {orig} − {orig} = {orig} + {twosVal} = {orig + twosVal} (drop carry → 0 ✓)
      </InfoBox>
    </SimCard>
  );
}
