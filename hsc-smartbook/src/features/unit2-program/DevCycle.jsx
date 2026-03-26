import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import styles from './unit2.module.css';

const STAGES = [
  {
    icon: '🔍', name: 'Problem Analysis',
    desc: 'Understand what needs to be solved. Identify inputs, outputs and constraints before touching code.',
    points: ['Read and re-read the problem statement carefully', 'Identify all required inputs', 'Define the expected outputs', 'Note edge cases and constraints'],
  },
  {
    icon: '📐', name: 'Algorithm Design',
    desc: 'Plan a step-by-step logical solution. Pseudocode and flowcharts live here.',
    points: ['Break the problem into smaller sub-problems', 'Write pseudocode or draw a flowchart', 'Choose appropriate data structures', 'Dry-run logic with sample inputs'],
  },
  {
    icon: '💻', name: 'Coding',
    desc: 'Translate the algorithm into actual source code using proper syntax.',
    points: ['Follow the algorithm exactly', 'Use correct language syntax', 'Write clean, readable code', 'Add inline comments for clarity'],
  },
  {
    icon: '🧪', name: 'Testing & Debugging',
    desc: 'Run the program with various inputs to verify correctness and fix errors.',
    points: ['Test with normal/valid inputs', 'Test boundary and edge cases', 'Identify and fix syntax & logic bugs', 'Repeat until all test cases pass'],
  },
  {
    icon: '📝', name: 'Documentation',
    desc: 'Write clear documentation for users and future maintainers.',
    points: ['Write a user manual / README', 'Document the algorithm used', 'Comment source code thoroughly', 'Attach flowchart and test results'],
  },
];

export default function DevCycle({ color }) {
  const [active, setActive] = useState(0);
  const stage = STAGES[active];

  return (
    <SimCard
      icon="🔄"
      title="Program Development Cycle"
      subtitle="Click each stage to explore its purpose, activities and deliverables"
      color={color}
    >
      {/* Stage selector */}
      <div className={styles.stageBar} style={{ '--uc': color }}>
        {STAGES.map((s, i) => (
          <button
            key={i}
            className={`${styles.stageBtn} ${active === i ? styles.stageBtnActive : ''}`}
            style={{ '--uc': color }}
            onClick={() => setActive(i)}
          >
            <span className={styles.stageIcon}>{s.icon}</span>
            <span className={styles.stageName}>{s.name}</span>
          </button>
        ))}
      </div>

      {/* Detail card */}
      <div className={styles.stageDetail} style={{ '--uc': color }}>
        <div className={styles.stageDetailHeader}>
          <span style={{ fontSize: 36 }}>{stage.icon}</span>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color }}>
              {stage.name}
            </h3>
            <p style={{ fontSize: 13, color: 'var(--text2)', marginTop: 4, lineHeight: 1.5 }}>{stage.desc}</p>
          </div>
        </div>
        <div className={styles.pointsList}>
          {stage.points.map((p, i) => (
            <div key={i} className={`${styles.point} animate-slide`} style={{ animationDelay: `${i * 60}ms` }}>
              <span style={{ color, fontFamily: 'var(--font-mono)', fontSize: 12 }}>{i + 1}.</span>
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>
    </SimCard>
  );
}
