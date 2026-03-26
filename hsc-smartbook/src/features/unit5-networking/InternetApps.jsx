import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { ResultBox } from '../../components/ui/Display';
import styles from './unit5.module.css';

const APPS = [
  {
    name: 'Email',  icon: '📧', protocol: 'SMTP / POP3 / IMAP', port: '25 / 110 / 143',
    desc: 'Electronic mail enables asynchronous messaging over the internet. SMTP sends mail, POP3 and IMAP receive it.',
    flow: ['User composes email in client', 'SMTP sends to sender\'s mail server', 'DNS MX lookup finds recipient\'s server', 'Mail relayed to recipient\'s server', 'POP3/IMAP delivers to inbox'],
  },
  {
    name: 'WWW',    icon: '🌍', protocol: 'HTTP / HTTPS', port: '80 / 443',
    desc: 'World Wide Web — a system of interlinked hypertext documents accessed via web browsers using HTTP/HTTPS.',
    flow: ['User types URL in browser', 'DNS resolves domain → IP address', 'Browser sends HTTP GET request', 'Web server processes & responds', 'Browser renders HTML/CSS/JS page'],
  },
  {
    name: 'FTP',    icon: '📁', protocol: 'FTP / SFTP', port: '21 / 22',
    desc: 'File Transfer Protocol enables uploading and downloading files between computers over a network.',
    flow: ['Client connects on port 21 (control)', 'Authenticates with username/password', 'Separate data channel opens (port 20)', 'File transfer begins', 'Connection closes after transfer'],
  },
  {
    name: 'DNS',    icon: '🔍', protocol: 'DNS', port: '53',
    desc: 'Domain Name System acts as the internet\'s phonebook — translating human-readable domain names to IP addresses.',
    flow: ['App queries local DNS resolver', 'Resolver checks its cache first', 'Forwards to Root DNS server if needed', 'TLD server → Authoritative server', 'IP address returned to app'],
  },
  {
    name: 'VoIP',   icon: '📞', protocol: 'SIP / RTP', port: '5060 / dynamic',
    desc: 'Voice over IP — transmits voice calls as data packets over the internet. Skype, WhatsApp calls use this.',
    flow: ['Call initiated via SIP signalling', 'SIP negotiates codec and ports', 'RTP streams audio packets', 'Both parties exchange audio in real-time', 'SIP BYE message ends the call'],
  },
  {
    name: 'Telnet / SSH', icon: '💻', protocol: 'Telnet / SSH', port: '23 / 22',
    desc: 'Remote terminal access. Telnet is unencrypted (insecure). SSH encrypts everything for secure remote administration.',
    flow: ['Client initiates connection to server', 'SSH performs key exchange & authentication', 'Encrypted tunnel established', 'All commands sent securely over tunnel', 'Session terminated with exit command'],
  },
];

export default function InternetApps({ color }) {
  const [active, setActive] = useState(0);
  const app = APPS[active];

  return (
    <SimCard icon="🌐" title="Internet Applications" subtitle="Email · WWW · FTP · DNS · VoIP · SSH — explore protocols, ports and data flow for each service" color={color}>
      <div className={styles.appTabBar}>
        {APPS.map((a, i) => (
          <button key={i} className={`${styles.appTab} ${active === i ? styles.appTabActive : ''}`} style={{ '--uc': color }} onClick={() => setActive(i)}>
            {a.icon} {a.name}
          </button>
        ))}
      </div>

      <div className={styles.appGrid}>
        <div className={styles.appCard} style={{ border: `1px solid ${color}33` }}>
          <div style={{ fontSize: 38, marginBottom: 12 }}>{app.icon}</div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color, marginBottom: 8 }}>{app.name}</h3>
          <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 16 }}>{app.desc}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <ResultBox label="Protocol(s)" value={app.protocol} color={color} />
            <ResultBox label="Port(s)"     value={app.port}     color="#ff7b54" />
          </div>
        </div>

        <div className={styles.appCard} style={{ border: '1px solid var(--border)' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14 }}>How It Works (Step-by-Step)</p>
          <div className={styles.appFlow}>
            {app.flow.map((step, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 6 }}>
                <span style={{ color, fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 12, minWidth: 20 }}>{i + 1}.</span>
                <span style={{ color: 'var(--text)', fontSize: 13 }}>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SimCard>
  );
}
