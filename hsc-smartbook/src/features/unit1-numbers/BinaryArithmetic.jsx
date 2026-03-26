import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input, Select } from '../../components/ui/Field';
import { ResultBox, StepList } from '../../components/ui/Display';
import Button from '../../components/ui/Button';
import styles from './unit1.module.css';

const OPS = [
  { value: '+', label: '+ Addition'       },
  { value: '-', label: '− Subtraction'    },
  { value: '*', label: '× Multiplication' },
  { value: '/', label: '÷ Division'       },
];

function compute(a, b, op) {
  const na = parseInt(a, 2), nb = parseInt(b, 2);
  if (isNaN(na) || isNaN(nb)) return null;
  let res; const steps = [];
  steps.push(`Operand A: ${a}₂ = ${na}₁₀`);
  steps.push(`Operand B: ${b}₂ = ${nb}₁₀`);
  if (op === '+') {
    res = na + nb;
    steps.push(`Decimal: ${na} + ${nb} = ${res}`);
  } else if (op === '-') {
    res = na - nb;
    steps.push(`2's complement of B for subtraction`);
    steps.push(`Decimal: ${na} − ${nb} = ${res}`);
  } else if (op === '*') {
    res = na * nb;
    steps.push(`Decimal: ${na} × ${nb} = ${res}`);
  } else {
    if (nb === 0) return { error: 'Division by zero!' };
    res = Math.floor(na / nb);
    steps.push(`Integer division: floor(${na} ÷ ${nb}) = ${res}`);
  }
  steps.push(`Binary result: ${Math.abs(res).toString(2).padStart(8,'0')}${res < 0 ? ' (negative)' : ''}`);
  return { res, binary: Math.abs(res).toString(2), steps };
}

export default function BinaryArithmetic({ color }) {
  const [a,      setA]      = useState('1010');
  const [b,      setB]      = useState('0110');
  const [op,     setOp]     = useState('+');
  const [result, setResult] = useState(null);

  function sanitize(v) { return v.replace(/[^01]/g, ''); }

  function calculate() {
    const r = compute(a, b, op);
    setResult(r);
  }

  return (
    <SimCard
      icon="➕"
      title="Binary Arithmetic"
      subtitle="Perform binary addition, subtraction, multiplication and division with step-by-step decimal bridge"
      color={color}
    >
      <div className={styles.row}>
        <Input label="Binary A" value={a} onChange={v => setA(sanitize(v))} style={{ width: 130 }} />
        <Select label="Operation" value={op} onChange={setOp} options={OPS} />
        <Input label="Binary B" value={b} onChange={v => setB(sanitize(v))} style={{ width: 130 }} />
        <Button color={color} onClick={calculate} style={{ alignSelf: 'flex-end' }}>
          = Calculate
        </Button>
      </div>

      {result && !result.error && (
        <>
          <div className={styles.resultRow3}>
            <ResultBox label="A  (decimal)" value={parseInt(a, 2) || 0} color="var(--text2)" />
            <ResultBox label="B  (decimal)" value={parseInt(b, 2) || 0} color="var(--text2)" />
            <ResultBox label="Binary Result" value={result.binary} color={color} />
          </div>
          <StepList steps={result.steps} color={color} />
        </>
      )}
      {result?.error && (
        <p style={{ color: '#ff7b54', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
          ⚠ {result.error}
        </p>
      )}
    </SimCard>
  );
}
