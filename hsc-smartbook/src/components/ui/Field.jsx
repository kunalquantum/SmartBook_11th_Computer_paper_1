import styles from './Field.module.css';

export function Input({ label, value, onChange, type = 'text', min, max, placeholder, style = {} }) {
  return (
    <div className={styles.field}>
      {label && <label className={styles.label}>{label}</label>}
      <input
        className={styles.input}
        type={type}
        value={value}
        min={min}
        max={max}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        style={style}
      />
    </div>
  );
}

export function Select({ label, value, onChange, options = [] }) {
  return (
    <div className={styles.field}>
      {label && <label className={styles.label}>{label}</label>}
      <select className={styles.input} value={value} onChange={e => onChange(e.target.value)}>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
