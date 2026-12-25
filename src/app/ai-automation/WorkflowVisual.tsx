// Animated workflow illustration for the AI & Automation hero (pure SVG, no JS).
const node = { fill: "rgba(255,255,255,0.06)", stroke: "rgba(62,198,239,0.35)" };

function Node({
  x,
  y,
  w = 190,
  h = 64,
  title,
  sub,
  accent = "#3ec6ef",
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  sub?: string;
  accent?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="16" fill={node.fill} stroke={node.stroke} />
      <circle cx={x + 24} cy={y + h / 2} r="7" fill={accent} />
      <text x={x + 42} y={y + 28} fill="#ffffff" fontSize="15" fontFamily="NobelUno-SemiBold, sans-serif">
        {title}
      </text>
      <text x={x + 42} y={y + 47} fill="#8fa3b5" fontSize="12" fontFamily="NobelUno-Regular, sans-serif">
        {sub}
      </text>
    </g>
  );
}

const paths = [
  { id: "p1", d: "M200 110 C 250 110, 250 230, 268 230", dur: "2.6s", begin: "0s" },
  { id: "p2", d: "M200 350 C 250 350, 250 250, 268 250", dur: "2.6s", begin: "1.3s" },
  { id: "p3", d: "M372 220 C 410 220, 400 92, 440 92", dur: "2.2s", begin: "0.6s" },
  { id: "p4", d: "M372 240 C 410 240, 410 240, 440 240", dur: "2.2s", begin: "1.1s" },
  { id: "p5", d: "M372 260 C 410 260, 400 388, 440 388", dur: "2.2s", begin: "1.6s" },
];

export default function WorkflowVisual({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 480"
      role="img"
      aria-label="Diagram: inquiries from your website and email flow into an AI agent that updates your CRM, replies to the customer and notifies your team"
    >
      <defs>
        <radialGradient id="wfGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3ec6ef" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#3ec6ef" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wfCore" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2b90c3" />
          <stop offset="100%" stopColor="#3ec6ef" />
        </linearGradient>
      </defs>

      {/* connections */}
      {paths.map((p) => (
        <path key={p.id} id={p.id} d={p.d} fill="none" stroke="rgba(62,198,239,0.35)" strokeWidth="2" strokeDasharray="6 6">
          <animate attributeName="stroke-dashoffset" from="24" to="0" dur="1s" repeatCount="indefinite" />
        </path>
      ))}

      {/* moving data pulses */}
      {paths.map((p) => (
        <circle key={`d-${p.id}`} r="5" fill="#3ec6ef" opacity="0">
          {/* stay hidden until this pulse starts moving, otherwise it sits at the SVG origin */}
          <set attributeName="opacity" to="1" begin={p.begin} />
          <animateMotion dur={p.dur} begin={p.begin} repeatCount="indefinite" rotate="auto">
            <mpath href={`#${p.id}`} />
          </animateMotion>
        </circle>
      ))}

      {/* inputs */}
      <Node x={10} y={78} title="New inquiry" sub="Website · WhatsApp" />
      <Node x={10} y={318} title="Invoice received" sub="Email · PDF" />

      {/* AI core */}
      <circle cx="320" cy="240" r="110" fill="url(#wfGlow)">
        <animate attributeName="r" values="100;118;100" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="320" cy="240" r="56" fill="url(#wfCore)" />
      <circle cx="320" cy="240" r="66" fill="none" stroke="rgba(62,198,239,0.5)" strokeWidth="1.5" strokeDasharray="4 8">
        <animateTransform attributeName="transform" type="rotate" from="0 320 240" to="360 320 240" dur="14s" repeatCount="indefinite" />
      </circle>
      <text x="320" y="236" textAnchor="middle" fill="#fff" fontSize="18" fontFamily="NobelUno-Bold, sans-serif">
        AI Agent
      </text>
      <text x="320" y="256" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="9.5" fontFamily="NobelUno-Regular, sans-serif">
        reads · decides · acts
      </text>

      {/* outputs */}
      <Node x={440} y={60} title="CRM updated" sub="Lead scored & routed" />
      <Node x={440} y={208} title="Reply sent" sub="Instant, on-brand" accent="#5ee0a0" />
      <Node x={440} y={356} title="Team notified" sub="Slack · Email" accent="#f5c35b" />
    </svg>
  );
}
