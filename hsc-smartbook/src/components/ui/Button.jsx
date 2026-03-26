import styles from './Button.module.css';

/**
 * variant: 'fill' | 'ghost' | 'outline'
 */
export default function Button({
  children,
  onClick,
  color = 'var(--c1)',
  variant = 'fill',
  disabled = false,
  style = {},
  type = 'button',
}) {
  return (
    <button
      type={type}
      className={`${styles.btn} ${styles[variant]}`}
      style={{ '--btn-color': color, ...style }}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
