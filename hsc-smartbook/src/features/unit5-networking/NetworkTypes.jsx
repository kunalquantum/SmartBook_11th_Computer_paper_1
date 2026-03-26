import { useState } from 'react';
import SimCard from '../../components/ui/SimCard';
import { ResultBox } from '../../components/ui/Display';
import styles from './unit5.module.css';

const NETWORKS = {
  lan: {
    name: 'LAN', full: 'Local Area Network', color: '#00e5ff',
    range: '10 m – 1 km', speed: '100 Mbps – 10 Gbps',
    cost: 'Low', ownership: 'Private',
    desc: 'Covers a small area like an office, school or building. High speed, privately owned and managed.',
    nodes: [
      { x: 130, y: 70,  l: 'PC 1'    },
      { x: 240, y: 55,  l: 'PC 2'    },
      { x: 350, y: 70,  l: 'PC 3'    },
      { x: 190, y: 165, l: '🔀 Switch' },
      { x: 300, y: 165, l: '🖨 Printer'},
    ],
    edges: [[0,3],[1,3],[2,3],[3,4]],
  },
  wan: {
    name: 'WAN', full: 'Wide Area Network', color: '#fbbf24',
    range: 'Country / Global', speed: '1 Mbps – 100 Gbps',
    cost: 'High (leased lines)', ownership: 'Public / ISP',
    desc: 'Spans large geographic areas using ISP infrastructure. The Internet is the largest WAN.',
    nodes: [
      { x: 90,  y: 70,  l: 'Mumbai'  },
      { x: 310, y: 70,  l: 'Delhi'   },
      { x: 90,  y: 175, l: 'Pune'    },
      { x: 310, y: 175, l: 'Chennai' },
      { x: 200, y: 122, l: '🌐 Router'},
    ],
    edges: [[0,4],[1,4],[2,4],[3,4],[0,2],[1,3]],
  },
  p2p: {
    name: 'P2P', full: 'Peer-to-Peer', color: '#34d399',
    range: 'Small group', speed: 'Variable',
    cost: 'Very Low', ownership: 'Shared equally',
    desc: 'Every device is both client and server. No central authority. Used in homes and small offices.',
    nodes: [
      { x: 110, y: 70,  l: 'PC A' },
      { x: 310, y: 70,  l: 'PC B' },
      { x: 110, y: 175, l: 'PC C' },
      { x: 310, y: 175, l: 'PC D' },
      { x: 210, y: 122, l: 'PC E' },
    ],
    edges: [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]],
  },
  server: {
    name: 'Server-Based', full: 'Client-Server Network', color: '#a78bfa',
    range: 'Office / Enterprise', speed: 'High (dedicated)',
    cost: 'Medium–High', ownership: 'Organisation',
    desc: 'A central server manages resources. Clients request services. Secure, scalable and easy to manage.',
    nodes: [
      { x: 210, y: 50,  l: '🖥 Server' },
      { x: 80,  y: 160, l: 'Client 1' },
      { x: 160, y: 185, l: 'Client 2' },
      { x: 255, y: 185, l: 'Client 3' },
      { x: 335, y: 160, l: 'Client 4' },
    ],
    edges: [[0,1],[0,2],[0,3],[0,4]],
  },
};

export default function NetworkTypes({ color }) {
  const [active, setActive] = useState('lan');
  const net = NETWORKS[active];

  return (
    <SimCard icon="🌐" title="LAN vs WAN vs Network Types" subtitle="Compare topologies visually — click each type to see its diagram, specs and real-world use" color={color}>
      <div className={styles.netTabBar}>
        {Object.entries(NETWORKS).map(([key, val]) => (
          <button key={key} className={`${styles.netTab} ${active === key ? styles.netTabActive : ''}`} style={{ '--nc': val.color }} onClick={() => setActive(key)}>
            {val.name}
          </button>
        ))}
      </div>

      <div className={styles.netGrid}>
        {/* SVG diagram */}
        <svg className={styles.netSvg} viewBox="0 0 420 240" style={{ border: `1px solid ${net.color}33` }}>
          {net.edges.map(([a, b], i) => (
            <line key={i}
              x1={net.nodes[a].x} y1={net.nodes[a].y}
              x2={net.nodes[b].x} y2={net.nodes[b].y}
              stroke={net.color} strokeWidth={1.5} strokeOpacity={0.45} strokeDasharray="5 3"
            />
          ))}
          {net.nodes.map((node, i) => (
            <g key={i}>
              <circle cx={node.x} cy={node.y} r={24} fill={`${net.color}18`} stroke={net.color} strokeWidth={1.5} />
              <text x={node.x} y={node.y + 4} textAnchor="middle" fill={net.color} fontSize={9} fontFamily="Space Mono">{node.l}</text>
            </g>
          ))}
        </svg>

        {/* Meta */}
        <div className={styles.netMeta}>
          <div>
            <div className={styles.netMetaTitle} style={{ color: net.color }}>{net.full}</div>
            <div className={styles.netMetaDesc}>{net.desc}</div>
          </div>
          <div className={styles.netStats}>
            <ResultBox label="Coverage"   value={net.range}     color={net.color} />
            <ResultBox label="Speed"      value={net.speed}     color={net.color} />
            <ResultBox label="Cost"       value={net.cost}      color="var(--text2)" />
            <ResultBox label="Ownership"  value={net.ownership} color="var(--text2)" />
          </div>
        </div>
      </div>
    </SimCard>
  );
}
