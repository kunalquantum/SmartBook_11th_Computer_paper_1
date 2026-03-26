import { UNIT_META, TOPIC_META } from '../data/units';
import styles from './HomeScreen.module.css';

export default function HomeScreen({ onUnitSelect }) {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.glow} />
        <p className={styles.eyebrow}>Maharashtra State Board · HSC · Std. XI · Paper 1 (Software)</p>
        <h1 className={styles.title}>
          Computer Science<br />
          <span className={styles.titleAccent}>Interactive Smartbook</span>
        </h1>
        <p className={styles.desc}>
          Every chapter. Every topic. A live simulator you can tweak and play with —
          so concepts stick the first time.
        </p>

        {/* Unit cards */}
        <div className={styles.unitGrid}>
          {UNIT_META.map((unit, i) => (
            <button
              key={unit.id}
              className={styles.unitCard}
              style={{ '--uc': unit.hex, animationDelay: `${i * 80}ms` }}
              onClick={() => onUnitSelect(unit.id)}
            >
              <div className={styles.cardStripe} />
              <span className={styles.cardNum}>{unit.num}</span>
              <span className={styles.cardEmoji}>{unit.emoji}</span>
              <h3 className={styles.cardLabel}>{unit.label}</h3>
              <p className={styles.cardCount}>
                {TOPIC_META[unit.id]?.length ?? 0} simulators
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* How to use */}
      <section className={styles.howto}>
        <p className={styles.sectionLabel}>How to use</p>
        <div className={styles.howtoGrid}>
          {[
            ['01', 'Pick a Unit', 'Click any unit card or choose from the left sidebar.'],
            ['02', 'Choose a Topic', 'Each unit lists focused simulator topics underneath.'],
            ['03', 'Play & Learn', 'Change inputs in real time and watch the concepts respond.'],
          ].map(([n, t, d]) => (
            <div key={n} className={styles.howtoCard}>
              <span className={styles.howtoNum}>{n}</span>
              <h4 className={styles.howtoTitle}>{t}</h4>
              <p className={styles.howtoDesc}>{d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
