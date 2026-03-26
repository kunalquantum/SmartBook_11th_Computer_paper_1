import Badge from './Badge';
import styles from './SimCard.module.css';

export default function SimCard({ icon, title, subtitle, color = 'var(--c1)', children }) {
  return (
    <div className={`${styles.card} animate-fade`}>
      <div className={styles.header} style={{ '--card-color': color }}>
        <span className={styles.icon}>{icon}</span>
        <div className={styles.meta}>
          <h3 className={styles.title}>{title}</h3>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        <Badge color={color}>Interactive</Badge>
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
