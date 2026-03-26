import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { Input, Select } from '../../components/ui/Field';
import { InfoBox } from '../../components/ui/Display';
import styles from './unit4.module.css';

const VB_TYPES = [
  { type: 'Integer',  bytes: 2, range: '-32,768 to 32,767',         cast: v => Math.trunc(Number(v)) },
  { type: 'Long',     bytes: 4, range: '-2,147,483,648 to 2,147,483,647', cast: v => Math.trunc(Number(v)) },
  { type: 'Single',   bytes: 4, range: '±3.4×10³⁸ (7 digits)',     cast: v => parseFloat(Number(v).toFixed(7)) },
  { type: 'Double',   bytes: 8, range: '±1.7×10³⁰⁸ (15 digits)',   cast: v => parseFloat(Number(v).toFixed(15)) },
  { type: 'String',   bytes: 0, range: 'Variable length text',       cast: v => `"${v}"` },
  { type: 'Boolean',  bytes: 2, range: 'True (-1) or False (0)',     cast: v => (Number(v) !== 0 ? 'True (-1)' : 'False (0)') },
  { type: 'Variant',  bytes: 16,range: 'Any data type',              cast: v => `(auto) ${v}` },
  { type: 'Currency', bytes: 8, range: '±922 trillion (4 decimals)', cast: v => parseFloat(Number(v).toFixed(4)) },
];

const SCOPE_OPTIONS = [
  { value: 'local',  label: 'Local (inside Sub/Function)' },
  { value: 'module', label: 'Module-level (Dim at top)'   },
  { value: 'global', label: 'Global (Public keyword)'     },
];

export default function VBVariables({ color }) {
  const [varName, setVarName]   = useState('myVar');
  const [varValue, setVarValue] = useState('42');
  const [scope, setScope]       = useState('local');
  const [isConst, setIsConst]   = useState(false);

  const scopeKeyword = { local: 'Dim', module: 'Dim', global: 'Public' }[scope];
  const declKeyword  = isConst ? 'Const' : scopeKeyword;

  return (
    <SimCard icon="📋" title="Variables & Constants" subtitle="Declare variables with correct VB syntax, explore data types and scope" color={color}>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
        <Input label="Variable Name" value={varName} onChange={setVarName} style={{ width: 140 }} />
        <Input label="Value"         value={varValue} onChange={setVarValue} style={{ width: 120 }} />
        <Select label="Scope"        value={scope} onChange={setScope} options={SCOPE_OPTIONS} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <span style={{ fontSize: 10, color: 'var(--text2)', fontFamily: 'var(--font-mono)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Type</span>
          <button onClick={() => setIsConst(!isConst)} style={{ padding: '9px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', background: isConst ? color + '22' : 'var(--bg3)', color: isConst ? color : 'var(--text2)', fontFamily: 'var(--font-mono)', fontSize: 12, borderBottom: `2px solid ${isConst ? color : 'transparent'}', transition: 'all .18s'` }}>
            {isConst ? 'Const' : 'Variable'}
          </button>
        </div>
      </div>

      {/* Live declaration preview */}
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>Generated VB Declaration</p>
        <div className={styles.codeBox}>
          {VB_TYPES.slice(0, 4).map(t => (
            <div key={t.type} style={{ color: 'var(--text2)' }}>
              <span style={{ color }}>{declKeyword}</span>{' '}
              <span style={{ color: '#fbbf24' }}>{varName}</span>{' '}
              <span style={{ color: 'var(--text3)' }}>As</span>{' '}
              <span style={{ color: 'var(--c3)' }}>{t.type}</span>
              {isConst ? <><span style={{ color: 'var(--text3)' }}> = </span><span style={{ color: '#34d399' }}>{varValue}</span></> : ''}
            </div>
          ))}
        </div>
      </div>

      {/* Data types table */}
      <div className={styles.varGrid}>
        {VB_TYPES.map(t => {
          let casted; try { casted = String(t.cast(varValue)); } catch { casted = 'overflow'; }
          return (
            <div key={t.type} className={styles.varCard} style={{ border: `1px solid ${color}22` }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color, marginBottom: 3 }}>{t.type}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text)', marginBottom: 6 }}>{casted}</div>
              <div style={{ fontSize: 10, color: 'var(--text2)', lineHeight: 1.5 }}>{t.bytes > 0 ? `${t.bytes} bytes · ` : ''}{t.range}</div>
            </div>
          );
        })}
      </div>

      <InfoBox color={color}>
        💡 VB uses <strong>Dim</strong> to declare variables, <strong>Const</strong> for constants.
        Scope determines lifetime: Local vars die when Sub ends;
        Module-level persist while the form is open; Global/Public persist for the app lifetime.
      </InfoBox>
    </SimCard>
  );
}
