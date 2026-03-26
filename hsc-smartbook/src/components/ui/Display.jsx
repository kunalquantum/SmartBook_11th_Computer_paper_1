import styles from './Display.module.css';

/* ── ResultBox ────────────────────────────── */
export function ResultBox({ label, value, color = 'var(--c1)' }) {
  return (
    <div className={styles.resultBox} style={{ '--rc': color }}>
      <div className={styles.resultValue}>{value ?? '—'}</div>
      <div className={styles.resultLabel}>{label}</div>
    </div>
  );
}

/* ── StepList ─────────────────────────────── */
export function StepList({ steps = [], color = 'var(--c1)' }) {
  return (
    <div className={styles.stepList}>
      {steps.map((s, i) => (
        <div
          key={i}
          className={`${styles.stepItem} animate-slide`}
          style={{ '--sc': color, animationDelay: `${i * 45}ms` }}
        >
          <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
          <span className={styles.stepTxt}>{s}</span>
        </div>
      ))}
    </div>
  );
}

/* ── InfoBox ──────────────────────────────── */
export function InfoBox({ children, color = 'var(--c1)' }) {
  return (
    <div className={styles.infoBox} style={{ '--ic': color }}>
      {children}
    </div>
  );
}

/* ── MonoBlock ────────────────────────────── */
export function MonoBlock({ children, color = 'var(--text2)' }) {
  return (
    <pre className={styles.monoBlock} style={{ color }}>
      {children}
    </pre>
  );
}
