import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { InfoBox } from '../../components/ui/Display';
import styles from './unit5.module.css';

const TOPOS = [
  {
    name: 'Bus', icon: '🚌', color: '#00e5ff',
    desc: 'All devices share a single cable (backbone). Simple but a single break halts the whole network.',
    pros: ['Simple & cheap to install','Easy to extend'],
    cons: ['Single point of failure','Performance drops with more nodes'],
    svg: (c) => (
      <svg viewBox="0 0 320 100" style={{ width: '100%', background: 'var(--bg)', borderRadius: 8, border: `1px solid ${c}33` }}>
        <line x1="20" y1="50" x2="300" y2="50" stroke={c} strokeWidth={3} />
        {[60,130,200,270].map((x,i) => (
          <g key={i}>
            <line x1={x} y1="50" x2={x} y2="80" stroke={c} strokeWidth={1.5} strokeDasharray="3 2" />
            <circle cx={x} cy="88" r={10} fill={`${c}22`} stroke={c} strokeWidth={1.5} />
            <text x={x} y="92" textAnchor="middle" fill={c} fontSize={8} fontFamily="Space Mono">PC{i+1}</text>
          </g>
        ))}
      </svg>
    ),
  },
  {
    name: 'Star', icon: '⭐', color: '#fbbf24',
    desc: 'All devices connect to a central hub/switch. Most common in modern LANs. Failure of one node doesn\'t affect others.',
    pros: ['Easy to add/remove nodes','Fault isolation is easy'],
    cons: ['Central hub is single point of failure','More cable required'],
    svg: (c) => {
      const center = { x: 160, y: 55 };
      const leaves = [[80,15],[240,15],[40,80],[280,80],[160,100]];
      return (
        <svg viewBox="0 0 320 115" style={{ width: '100%', background: 'var(--bg)', borderRadius: 8, border: `1px solid ${c}33` }}>
          {leaves.map(([x,y],i) => (
            <line key={i} x1={center.x} y1={center.y} x2={x} y2={y} stroke={c} strokeWidth={1.5} strokeDasharray="4 2" />
          ))}
          <circle cx={center.x} cy={center.y} r={16} fill={`${c}22`} stroke={c} strokeWidth={2} />
          <text x={center.x} y={center.y+4} textAnchor="middle" fill={c} fontSize={8} fontFamily="Space Mono">HUB</text>
          {leaves.map(([x,y],i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={11} fill={`${c}18`} stroke={c} strokeWidth={1.5} />
              <text x={x} y={y+4} textAnchor="middle" fill={c} fontSize={7} fontFamily="Space Mono">P{i+1}</text>
            </g>
          ))}
        </svg>
      );
    },
  },
  {
    name: 'Ring', icon: '💍', color: '#a78bfa',
    desc: 'Devices form a closed loop. Data travels in one direction. Token Ring is the classic example.',
    pros: ['Equal access for all nodes','Predictable performance'],
    cons: ['One failure breaks the ring','Difficult to troubleshoot'],
    svg: (c) => {
      const pts = [0,1,2,3,4,5].map(i => ({ x: 160 + 70*Math.cos(i*Math.PI/3 - Math.PI/2), y: 60 + 55*Math.sin(i*Math.PI/3 - Math.PI/2) }));
      return (
        <svg viewBox="0 0 320 120" style={{ width: '100%', background: 'var(--bg)', borderRadius: 8, border: `1px solid ${c}33` }}>
          {pts.map((p,i) => {
            const n = pts[(i+1)%pts.length];
            return <line key={i} x1={p.x} y1={p.y} x2={n.x} y2={n.y} stroke={c} strokeWidth={1.5} />;
          })}
          {pts.map((p,i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={13} fill={`${c}22`} stroke={c} strokeWidth={1.5} />
              <text x={p.x} y={p.y+4} textAnchor="middle" fill={c} fontSize={8} fontFamily="Space Mono">P{i+1}</text>
            </g>
          ))}
        </svg>
      );
    },
  },
  {
    name: 'Mesh', icon: '🕸️', color: '#34d399',
    desc: 'Every device connects to every other device. Highly fault-tolerant but expensive. Used in critical backbone networks.',
    pros: ['No single point of failure','Multiple data paths'],
    cons: ['Very expensive','Complex to manage'],
    svg: (c) => {
      const pts = [0,1,2,3].map(i => ({ x: 120 + 80*Math.cos(i*Math.PI/2), y: 60 + 45*Math.sin(i*Math.PI/2) }));
      const edges = [];
      for (let i=0;i<pts.length;i++) for (let j=i+1;j<pts.length;j++) edges.push([i,j]);
      return (
        <svg viewBox="0 0 320 120" style={{ width: '100%', background: 'var(--bg)', borderRadius: 8, border: `1px solid ${c}33` }}>
          {edges.map(([a,b],i) => (
            <line key={i} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} stroke={c} strokeWidth={1.2} strokeOpacity={0.6} />
          ))}
          {pts.map((p,i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={14} fill={`${c}22`} stroke={c} strokeWidth={1.5} />
              <text x={p.x} y={p.y+4} textAnchor="middle" fill={c} fontSize={8} fontFamily="Space Mono">P{i+1}</text>
            </g>
          ))}
        </svg>
      );
    },
  },
  {
    name: 'Tree', icon: '🌳', color: '#ff7b54',
    desc: 'Hierarchical topology combining star and bus. Used in large organisations with departments.',
    pros: ['Hierarchical management','Scalable structure'],
    cons: ['Root failure disables network','Complex cabling'],
    svg: (c) => (
      <svg viewBox="0 0 320 120" style={{ width: '100%', background: 'var(--bg)', borderRadius: 8, border: `1px solid ${c}33` }}>
        {/* root */}
        <circle cx={160} cy={15} r={12} fill={`${c}22`} stroke={c} strokeWidth={1.5} />
        <text x={160} y={19} textAnchor="middle" fill={c} fontSize={8} fontFamily="Space Mono">Root</text>
        {/* branches */}
        {[[80,55],[240,55]].map(([x,y],i) => (
          <g key={i}>
            <line x1={160} y1={15} x2={x} y2={y} stroke={c} strokeWidth={1.5} strokeDasharray="4 2" />
            <circle cx={x} cy={y} r={11} fill={`${c}18`} stroke={c} strokeWidth={1.5} />
            <text x={x} y={y+4} textAnchor="middle" fill={c} fontSize={7} fontFamily="Space Mono">SW{i+1}</text>
          </g>
        ))}
        {/* leaves */}
        {[[40,100],[80,100],[120,100],[200,100],[240,100],[280,100]].map(([x,y],i) => {
          const parent = i < 3 ? 80 : 240;
          return (
            <g key={i}>
              <line x1={parent} y1={55} x2={x} y2={y} stroke={c} strokeWidth={1} strokeDasharray="3 2" strokeOpacity={0.6} />
              <circle cx={x} cy={y} r={9} fill={`${c}15`} stroke={c} strokeWidth={1.2} />
              <text x={x} y={y+4} textAnchor="middle" fill={c} fontSize={7} fontFamily="Space Mono">P{i+1}</text>
            </g>
          );
        })}
      </svg>
    ),
  },
];

export default function NetworkTopology({ color }) {
  const [active, setActive] = useState(0);
  const topo = TOPOS[active];

  return (
    <SimCard icon="🔗" title="Network Topologies" subtitle="Bus · Star · Ring · Mesh · Tree — visualize physical arrangement and understand trade-offs" color={color}>
      <div className={styles.topoGrid} style={{ marginBottom: 20 }}>
        {TOPOS.map((t, i) => (
          <button key={i} className={`${styles.topoCard} ${active === i ? styles.topoCardActive : ''}`} style={{ '--uc': t.color }} onClick={() => setActive(i)}>
            <div className={styles.topoName} style={{ color: active === i ? t.color : 'var(--text)' }}>{t.icon} {t.name}</div>
            <div className={styles.topoDesc}>{t.desc.slice(0, 55)}…</div>
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div>
          {topo.svg(topo.color)}
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: topo.color, marginBottom: 8 }}>{topo.icon} {topo.name} Topology</h3>
          <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 14 }}>{topo.desc}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div style={{ background: '#34d39912', border: '1px solid #34d39933', borderRadius: 8, padding: '12px 14px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#34d399', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6 }}>Advantages</div>
              {topo.pros.map((p,i) => <div key={i} style={{ fontSize: 12, color: '#34d399', marginBottom: 3 }}>✓ {p}</div>)}
            </div>
            <div style={{ background: '#ff7b5412', border: '1px solid #ff7b5433', borderRadius: 8, padding: '12px 14px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#ff7b54', letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 6 }}>Disadvantages</div>
              {topo.cons.map((c,i) => <div key={i} style={{ fontSize: 12, color: '#ff7b54', marginBottom: 3 }}>✗ {c}</div>)}
            </div>
          </div>
        </div>
      </div>
    </SimCard>
  );
}
