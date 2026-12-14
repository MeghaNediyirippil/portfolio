// Lightweight CSS mock-ups standing in for product screenshots.
// Swap any of these for an <img> once real (shareable) screenshots exist.

// We-Connect: campaign dashboard.
const Campaign = () => (
  <div className="thumb thumb--dash">
    <div className="td-side">
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} />
      ))}
    </div>
    <div className="td-main">
      <div className="td-kpis">
        <i />
        <i />
        <i />
      </div>
      <svg viewBox="0 0 120 40" preserveAspectRatio="none" className="td-chart">
        <polyline points="0,32 12,26 24,29 36,18 48,22 60,12 72,16 84,8 96,14 108,6 120,10" />
      </svg>
      <div className="td-bars">
        {[40, 70, 55, 90, 65, 80, 50, 95, 60, 75].map((h, i) => (
          <i key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  </div>
);

// Lead Engine / Orchestrator: workflow canvas with connected nodes.
const Workflow = () => (
  <div className="thumb thumb--flow">
    <svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid meet" className="tf-svg">
      <path d="M46 55 H74 M126 55 C140 55 140 28 154 28 M126 55 C140 55 140 82 154 82" />
      <rect x="10" y="44" width="36" height="22" rx="5" className="tf-start" />
      <rect x="74" y="42" width="52" height="26" rx="5" className="tf-node" />
      <rect x="154" y="17" width="36" height="22" rx="5" className="tf-node" />
      <rect x="154" y="71" width="36" height="22" rx="5" className="tf-alt" />
      <line x1="82" y1="51" x2="116" y2="51" className="tf-text" />
      <line x1="82" y1="59" x2="104" y2="59" className="tf-text" />
    </svg>
    <div className="tf-panel">
      <i />
      <i />
      <i />
      <span />
    </div>
  </div>
);

// We-Link: billing / invoice view.
const Billing = () => (
  <div className="thumb thumb--bill">
    <div className="tb-head">
      <i className="tb-title" />
      <i className="tb-badge" />
    </div>
    <div className="tb-plans">
      <div />
      <div className="is-active" />
      <div />
    </div>
    {[0, 1, 2].map((r) => (
      <div key={r} className="tb-row">
        <i />
        <i />
        <i className="tb-amt" />
      </div>
    ))}
  </div>
);

const variants = { campaign: Campaign, workflow: Workflow, billing: Billing };

export default function Thumb({ variant }) {
  const Comp = variants[variant];
  return Comp ? <Comp /> : null;
}
