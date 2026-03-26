import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { InfoBox } from '../../components/ui/Display';
import styles from './unit5.module.css';

const PROTOCOLS = [
  { name: 'HTTP',   port: '80',     layer: 'Application', use: 'Web page transfer (HyperText Transfer Protocol)',        secure: false },
  { name: 'HTTPS',  port: '443',    layer: 'Application', use: 'Secure web transfer (HTTP + SSL/TLS encryption)',        secure: true  },
  { name: 'FTP',    port: '21',     layer: 'Application', use: 'File transfer between computers',                        secure: false },
  { name: 'SFTP',   port: '22',     layer: 'Application', use: 'Secure file transfer (FTP over SSH)',                    secure: true  },
  { name: 'SMTP',   port: '25',     layer: 'Application', use: 'Sending emails (Simple Mail Transfer Protocol)',         secure: false },
  { name: 'POP3',   port: '110',    layer: 'Application', use: 'Receiving emails — downloads & deletes from server',     secure: false },
  { name: 'IMAP',   port: '143',    layer: 'Application', use: 'Receiving emails — keeps mail on server (sync)',         secure: false },
  { name: 'DNS',    port: '53',     layer: 'Application', use: 'Resolves domain names to IP addresses',                  secure: false },
  { name: 'DHCP',   port: '67/68',  layer: 'Application', use: 'Assigns IP addresses automatically (DORA process)',      secure: false },
  { name: 'Telnet', port: '23',     layer: 'Application', use: 'Remote terminal access (unencrypted, legacy)',           secure: false },
  { name: 'SSH',    port: '22',     layer: 'Application', use: 'Secure remote shell & tunnelling',                       secure: true  },
  { name: 'TCP',    port: '—',      layer: 'Transport',   use: 'Reliable, ordered delivery (connection-oriented)',       secure: false },
  { name: 'UDP',    port: '—',      layer: 'Transport',   use: 'Fast, unreliable delivery (connectionless)',             secure: false },
  { name: 'IP',     port: '—',      layer: 'Network',     use: 'Logical addressing & routing between networks',          secure: false },
  { name: 'ARP',    port: '—',      layer: 'Data Link',   use: 'Maps IP addresses to MAC (hardware) addresses',          secure: false },
];

const LAYERS = ['All', 'Application', 'Transport', 'Network', 'Data Link'];

export default function Protocols({ color }) {
  const [filter,  setFilter]  = useState('All');
  const [search,  setSearch]  = useState('');

  const visible = PROTOCOLS.filter(p =>
    (filter === 'All' || p.layer === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) || p.use.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <SimCard icon="📡" title="Protocols & Ports Reference" subtitle="All key networking protocols — filter by OSI layer or search by name / use" color={color}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginBottom: 16 }}>
        <input
          placeholder="Search protocol or use…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', fontFamily: 'var(--font-mono)', fontSize: 12, padding: '8px 12px', borderRadius: 8, outline: 'none', width: 220 }}
          onFocus={e => e.target.style.borderColor = color}
          onBlur={e  => e.target.style.borderColor = 'var(--border)'}
        />
        <div style={{ display: 'flex', gap: 5 }}>
          {LAYERS.map(l => (
            <button key={l} onClick={() => setFilter(l)} style={{ padding: '7px 12px', borderRadius: 7, border: 'none', cursor: 'pointer', background: filter === l ? color + '22' : 'var(--bg3)', color: filter === l ? color : 'var(--text2)', fontFamily: 'var(--font-mono)', fontSize: 11, borderBottom: `2px solid ${filter === l ? color : 'transparent'}`, transition: 'all .18s' }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
        <table className={styles.protoTable}>
          <thead>
            <tr>
              <th style={{ color }}>Protocol</th>
              <th>Port</th>
              <th>OSI Layer</th>
              <th>Purpose</th>
              <th>Secure</th>
            </tr>
          </thead>
          <tbody>
            {visible.map(p => (
              <tr key={p.name}>
                <td style={{ color, fontWeight: 700 }}>{p.name}</td>
                <td style={{ color: 'var(--text)' }}>{p.port}</td>
                <td style={{ color: 'var(--text2)' }}>{p.layer}</td>
                <td style={{ color: 'var(--text2)', fontSize: 11 }}>{p.use}</td>
                <td>{p.secure ? <span style={{ color: '#34d399' }}>🔒 Yes</span> : <span style={{ color: 'var(--text3)' }}>—</span>}</td>
              </tr>
            ))}
            {visible.length === 0 && (
              <tr><td colSpan={5} style={{ color: 'var(--text3)', textAlign: 'center', padding: 20 }}>No protocols match your search.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <InfoBox color={color} style={{ marginTop: 14 }}>
        💡 OSI Model layers (top→bottom): Application → Presentation → Session → Transport → Network → Data Link → Physical.
        Protocols operate at different layers — HTTP at Application, TCP/UDP at Transport, IP at Network.
      </InfoBox>
    </SimCard>
  );
}
