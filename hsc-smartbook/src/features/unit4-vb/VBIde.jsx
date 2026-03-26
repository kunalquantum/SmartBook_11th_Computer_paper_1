import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import styles from './unit4.module.css';

const COMPONENTS = {
  toolbox: {
    icon: '🧰', name: 'Toolbox',
    desc: 'Contains all UI controls you drag onto the Form Designer. Each control becomes an object with properties, methods and events.',
    items: ['TextBox','CommandButton','Label','ListBox','ComboBox','CheckBox','OptionButton','Timer','PictureBox','Frame','HScrollBar','VScrollBar'],
  },
  menubar: {
    icon: '☰', name: 'Menu Bar',
    desc: 'Top-level IDE navigation. Controls all aspects of the development environment from file management to running programs.',
    items: ['File','Edit','View','Project','Format','Debug','Run','Tools','Add-Ins','Window','Help'],
  },
  toolbar: {
    icon: '🔨', name: 'Tool Bar',
    desc: 'Quick-access icon buttons for the most common actions. Sits directly below the Menu Bar for one-click access.',
    items: ['▶ Run (F5)','⏹ Stop','💾 Save','✂ Cut','📋 Paste','↩ Undo','↪ Redo','🔍 Find'],
  },
  properties: {
    icon: '⚙️', name: 'Properties Window',
    desc: 'Shows and edits all properties of the currently selected control or form. Changes here reflect instantly on the form.',
    items: ['Name','Caption / Text','Font','BackColor','ForeColor','Width / Height','Enabled','Visible','TabIndex','Tag'],
  },
  form: {
    icon: '🖼️', name: 'Form Designer',
    desc: 'The visual canvas (WYSIWYG) where you design the UI by dragging controls from the Toolbox. Represents the window your users will see.',
    items: ['Form1 (default)','Drag & Drop controls','Resize handles','Grid snapping','Tab order management'],
  },
};

export default function VBIde({ color }) {
  const [active, setActive] = useState('toolbox');
  const comp = COMPONENTS[active];

  return (
    <SimCard icon="🖥️" title="VB IDE Components Explorer" subtitle="Click each IDE component to understand its role, purpose and what it contains" color={color}>
      <div className={styles.ideGrid}>
        {Object.entries(COMPONENTS).map(([key, val]) => (
          <button
            key={key}
            className={`${styles.ideTab} ${active === key ? styles.ideTabActive : ''}`}
            style={{ '--uc': color }}
            onClick={() => setActive(key)}
          >
            <span className={styles.ideTabIcon}>{val.icon}</span>
            <span className={styles.ideTabName}>{val.name}</span>
          </button>
        ))}
      </div>

      <div className={styles.ideDetail}>
        <div className={styles.ideDetailCard} style={{ background: 'var(--bg)', border: `1px solid ${color}33` }}>
          <div style={{ fontSize: 34, marginBottom: 10 }}>{comp.icon}</div>
          <h3 className={styles.ideDetailTitle} style={{ color }}>{comp.name}</h3>
          <p className={styles.ideDetailDesc}>{comp.desc}</p>
        </div>
        <div className={styles.ideDetailCard} style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>Contents</p>
          <div className={styles.ideItemList}>
            {comp.items.map(item => (
              <div key={item} className={styles.ideItem}>{item}</div>
            ))}
          </div>
        </div>
      </div>
    </SimCard>
  );
}
