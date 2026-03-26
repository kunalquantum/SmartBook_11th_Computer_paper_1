import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input, Select } from '../../components/ui/Field';
import { ResultBox, StepList } from '../../components/ui/Display';
import Button from '../../components/ui/Button';
import styles from './unit1.module.css';

const BASE_OPTIONS = [
  { value: '2',  label: 'Binary (Base 2)'      },
  { value: '8',  label: 'Octal (Base 8)'        },
  { value: '10', label: 'Decimal (Base 10)'     },
  { value: '16', label: 'Hexadecimal (Base 16)' },
];

function buildSteps(n, toBase) {
  const steps = [];
  const baseNames = { 2: 'Binary', 8: 'Octal', 16: 'Hexadecimal' };
  const hexMap    = '0123456789ABCDEF';

  if (toBase === 10) return [`Decimal value is simply ${n}`];

  let tmp = n;
  const digits = [];
  while (tmp > 0) {
    const r = tmp % toBase;
    steps.push(`${tmp} ÷ ${toBase} = ${Math.floor(tmp / toBase)}  remainder  ${hexMap[r]}`);
    digits.unshift(hexMap[r]);
    tmp = Math.floor(tmp / toBase);
  }
  if (digits.length === 0) digits.push('0');
  steps.push(`Read remainders bottom-up → ${digits.join('')}  (${baseNames[toBase] ?? `Base-${toBase}`})`);
  return steps;
}

export default function BaseConverter({ color }) {
  const [input,    setInput]    = useState('42');
  const [fromBase, setFromBase] = useState('10');
  const [toBase,   setToBase]   = useState('2');
  const [result,   setResult]   = useState(null);
  const [steps,    setSteps]    = useState([]);

  function convert() {
    const decimal = parseInt(input, parseInt(fromBase));
    if (isNaN(decimal)) { setResult('Invalid input'); setSteps([]); return; }

    const out = decimal.toString(parseInt(toBase)).toUpperCase();
    setResult(out);
    setSteps(buildSteps(decimal, parseInt(toBase)));
  }

  return (
    <SimCard
      icon="🔄"
      title="Base Converter"
      subtitle="Convert between Binary, Octal, Decimal and Hexadecimal with a full division-remainder walkthrough"
      color={color}
    >
      <div className={styles.row}>
        <Input  label="Enter Number" value={input}    onChange={setInput}    />
        <Select label="From Base"    value={fromBase} onChange={setFromBase} options={BASE_OPTIONS} />
        <Select label="To Base"      value={toBase}   onChange={setToBase}   options={BASE_OPTIONS} />
        <Button color={color} onClick={convert} style={{ alignSelf: 'flex-end' }}>
          Convert →
        </Button>
      </div>

      {result !== null && (
        <>
          <div className={styles.resultRow}>
            <ResultBox label={`Base-${fromBase} Input`}  value={input.toUpperCase()} color="var(--text2)" />
            <ResultBox label={`Base-${toBase}  Result`}  value={result}              color={color} />
          </div>
          <StepList steps={steps} color={color} />
        </>
      )}
    </SimCard>
  );
}
