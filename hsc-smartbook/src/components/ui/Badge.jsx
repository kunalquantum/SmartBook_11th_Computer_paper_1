import styles from './Badge.module.css';

export default function Badge({ color = 'var(--c1)', children }) {
  return (
    <span className={styles.badge} style={{ '--badge-color': color }}>
      {children}
    </span>
  );
}
