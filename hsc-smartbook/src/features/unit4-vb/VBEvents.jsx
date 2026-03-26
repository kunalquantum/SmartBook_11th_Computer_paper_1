import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { MonoBlock } from '../../components/ui/Display';
import styles from './unit4.module.css';

export default function VBEvents({ color }) {
  const [clicks,  setClicks]  = useState(0);
  const [text,    setText]    = useState('Hello, VB!');
  const [inputVal,setInputVal]= useState('');
  const [log,     setLog]     = useState([]);
  const [bgColor, setBgColor] = useState('#f0f0f0');

  const addLog = (msg) =>
    setLog(prev => [{ msg, time: new Date().toLocaleTimeString('en', { hour12: false, hour:'2-digit', minute:'2-digit', second:'2-digit' }) }, ...prev].slice(0, 10));

  const handleClick = () => {
    setClicks(c => c + 1);
    addLog(`Button1_Click() fired — clicks = ${clicks + 1}`);
  };

  const handleChangeText = () => {
    setText('VB is fun!');
    addLog('Button2_Click() → Label1.Caption updated');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      setText(inputVal || 'Hello, VB!');
      addLog(`Text1_KeyPress(Enter) → Label updated to "${inputVal}"`);
    }
  };

  const handleToggleBg = () => {
    const next = bgColor === '#f0f0f0' ? '#cce5ff' : '#f0f0f0';
    setBgColor(next);
    addLog(`Form_Click() → BackColor changed to ${next}`);
  };

  return (
    <SimCard icon="🖱️" title="Event-Driven Programming" subtitle="Interact with a live mock VB form — watch events fire and code execute in real time" color={color}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Mock VB form */}
        <div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>VB Form (click to interact)</p>
          <div className={styles.mockForm}>
            <div className={styles.mockTitleBar} style={{ background: color }}>
              <span>Form1</span>
              <span style={{ opacity: .7 }}>× □ −</span>
            </div>
            <div className={styles.mockBody} style={{ background: bgColor, cursor: 'pointer' }} onClick={handleToggleBg}>
              {/* Label */}
              <div style={{ fontFamily: 'sans-serif', fontSize: 14, color: '#000', marginBottom: 10, padding: '4px 6px', background: 'rgba(255,255,255,.5)', borderRadius: 2 }}>
                {text}
              </div>

              {/* TextBox */}
              <input
                className={styles.mockInput}
                placeholder="Type here and press Enter…"
                value={inputVal}
                onChange={e => { setInputVal(e.target.value); addLog(`Text1_Change() → "${e.target.value}"`); }}
                onKeyDown={handleKeyPress}
                onClick={e => e.stopPropagation()}
              />

              {/* Buttons */}
              <div style={{ display: 'flex', gap: 8 }}>
                <button className={styles.mockBtn} onClick={e => { e.stopPropagation(); handleClick(); }}>
                  Count ({clicks})
                </button>
                <button className={styles.mockBtn} onClick={e => { e.stopPropagation(); handleChangeText(); }}>
                  Change Label
                </button>
              </div>

              <div style={{ marginTop: 8, fontSize: 10, color: '#555', fontFamily: 'sans-serif' }}>
                Click form background to change colour
              </div>
            </div>
          </div>
        </div>

        {/* Event log + code */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>Live Event Log</p>
            <div className={styles.eventLog}>
              {log.length === 0 && (
                <span style={{ color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>No events yet — interact with the form above…</span>
              )}
              {log.map((entry, i) => (
                <div key={i} className={styles.eventEntry} style={{ color: i === 0 ? color : 'var(--text2)' }}>
                  <span style={{ color: 'var(--text3)' }}>[{entry.time}]</span> {entry.msg}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>VB Code</p>
            <MonoBlock color="var(--text2)">
              <span style={{ color }}>Private Sub</span> Command1_Click(){'\n'}
              {'  '}clicks = clicks + 1{'\n'}
              {'  '}Label1.Caption = clicks{'\n'}
              <span style={{ color }}>End Sub</span>{'\n\n'}
              <span style={{ color }}>Private Sub</span> Text1_Change(){'\n'}
              {'  '}Label1.Caption = Text1.Text{'\n'}
              <span style={{ color }}>End Sub</span>
            </MonoBlock>
          </div>
        </div>
      </div>
    </SimCard>
  );
}
