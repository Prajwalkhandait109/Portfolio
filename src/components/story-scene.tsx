type Scene = "queue" | "storage" | "pi";

/** Illustrative cycles explain sequencing; their timing is not measured performance. */
export function StoryScene({ scene }: { scene: Scene }) {
  const labels = {
    queue: "An image is stored. A job enters the queue, then a worker runs inference. The application can continue while it waits for a callback.",
    storage: "Network storage is offline. A recording moves to local disk while capacity is available. Clips synchronize after the network returns.",
    pi: "A tracked person crosses the counting line. One crossing produces one count. This is a conceptual example, not a measured count.",
  };
  return (
    <svg viewBox="0 0 480 360" className={`story-art art-${scene}`} role="img" aria-label={labels[scene]}>
      <rect x="12" y="18" width="456" height="324" rx="26" fill="var(--scene-sky)" opacity=".65" />
      {scene === "queue" ? <>
        <text x="32" y="57" className="tech-label">Image stored → job queued</text>
        <path d="M40 191H302" className="tech-wire" />
        <rect x="32" y="108" width="225" height="143" rx="12" className="tech-outline" />
        <text x="48" y="136" className="tech-label">Job queue</text>
        {[0, 1, 2].map(i => <g key={i} className={`tech-job tech-job-${i}`}>
          <rect x={48+i*62} y="163" width="45" height="52" rx="7" fill="var(--color-raised)" stroke="var(--color-accent)" strokeWidth="2" />
          <path d={`M${58+i*62} 178h25m-25 10h18m-18 10h22`} className="scene-line" />
        </g>)}
        <g><rect x="302" y="108" width="145" height="143" rx="20" fill="var(--scene-body)" stroke="var(--color-accent)" strokeWidth="2" />
          <text x="374" y="138" textAnchor="middle" className="tech-label">Worker</text>
          <circle cx="353" cy="164" r="5" fill="currentColor" /><circle cx="396" cy="164" r="5" fill="currentColor" />
          <path d="M360 184q14 12 28 0" className="scene-line" />
          <rect x="320" y="213" width="108" height="9" rx="4" fill="var(--color-raised)" />
          <rect x="320" y="213" width="108" height="9" rx="4" fill="var(--color-accent)" className="tech-progress" />
        </g>
        <path d="M375 253v31H80m12-8-12 8 12 8" className="tech-wire" />
        <circle cx="375" cy="284" r="6" fill="var(--color-accent)" className="tech-callback" />
        <text x="36" y="320" className="tech-label">App continues → callback later</text>
      </> : scene === "storage" ? <>
        <text x="32" y="57" className="tech-label">Network offline → save locally</text>
        <rect x="35" y="139" width="110" height="85" rx="15" fill="var(--color-raised)" stroke="currentColor" strokeWidth="2" />
        <circle cx="90" cy="181" r="25" fill="var(--scene-body)" stroke="var(--color-accent)" strokeWidth="3" /><circle cx="90" cy="181" r="10" fill="var(--color-accent)" />
        <text x="35" y="254" className="tech-label">Recorder</text>
        <path d="M150 163 286 104" className="tech-wire" strokeDasharray="6 6" />
        <rect x="289" y="76" width="150" height="68" rx="12" fill="var(--color-raised)" stroke="currentColor" strokeWidth="2" />
        <text x="364" y="102" textAnchor="middle" className="tech-label">Network</text>
        <path d="m354 115 20 20m0-20-20 20" stroke="#a5422b" strokeWidth="3" />
        <path d="M150 204h60l35 34h44" className="tech-wire" />
        <rect x="289" y="203" width="150" height="76" rx="12" fill="var(--scene-body)" stroke="var(--color-accent)" strokeWidth="2" />
        <text x="364" y="233" textAnchor="middle" className="tech-label">Local disk</text>
        <circle cx="310" cy="257" r="5" fill="var(--color-accent)" /><path d="M330 257h85" className="scene-line" />
        <rect x="0" y="0" width="16" height="12" rx="3" fill="var(--color-accent)" className="tech-clip" />
        <text x="32" y="320" className="tech-label">Sync when storage returns</text>
      </> : <>
        <text x="32" y="57" className="tech-label">Track → cross line → count</text>
        <path d="M190 82v209" stroke="var(--color-accent)" strokeWidth="3" strokeDasharray="6 7" />
        <g className="tech-person"><rect x="92" y="105" width="66" height="167" rx="8" fill="none" stroke="#347457" strokeWidth="2" strokeDasharray="4 4" /><circle cx="125" cy="135" r="18" fill="var(--color-raised)" stroke="currentColor" strokeWidth="2" /><path d="M125 155v65m0-45-25 25m25-25 25 15m-25 30-22 40m22-40 23 35" className="scene-line" /><circle cx="125" cy="190" r="5" fill="var(--color-accent)" /></g>
        <rect x="290" y="127" width="150" height="133" rx="20" fill="var(--scene-body)" stroke="var(--color-accent)" strokeWidth="2" />
        <text x="365" y="160" textAnchor="middle" className="tech-label">Pi CPU</text>
        <rect x="339" y="177" width="52" height="52" rx="8" fill="var(--color-raised)" stroke="currentColor" strokeWidth="2" />
        <path d="M349 169v8m16-8v8m16-8v8m-32 52v8m16-8v8m16-8v8" className="scene-line" />
        <text x="365" y="212" textAnchor="middle" className="tech-label tech-count">+1</text>
        <text x="32" y="320" className="tech-label">One crossing, one count</text>
      </>}
    </svg>
  );
}
