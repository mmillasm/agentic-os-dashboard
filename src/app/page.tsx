const STATS = [
  { label: "Active Agents", value: "12", delta: "+3 today" },
  { label: "Tasks Completed", value: "847", delta: "+24 today" },
  { label: "Revenue MTD", value: "$14,280", delta: "+8.2%" },
  { label: "Uptime", value: "99.9%", delta: "Last 30 days" },
];

export default function OverviewPage() {
  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Overview</h1>
        <p className="page-subtitle">Real-time system status and performance metrics</p>
      </header>

      <div className="stats-grid">
        {STATS.map(({ label, value, delta }) => (
          <div key={label} className="stat-card">
            <p className="stat-label">{label}</p>
            <p className="stat-value">{value}</p>
            <p className="stat-delta">{delta}</p>
          </div>
        ))}
      </div>
    </>
  );
}
