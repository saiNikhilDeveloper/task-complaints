const DashboardCard = ({ title, value, icon, color }) => {
  return (
    <div className="igrs-stat-card">

      {/* Top Row */}
      <div className="d-flex align-items-start justify-content-between">

        {/* Left — Label + Value */}
        <div style={{ flex: 1 }}>
          <p className="stat-label">{title}</p>
          <h2 className="stat-value">{value}</h2>
        </div>

        {/* Right — Icon Circle */}
        <div
          className={`igrs-stat-icon ${color}`}
          style={{
            background: undefined,
          }}
        >
          {icon}
        </div>

      </div>

      {/* Bottom — Trend badge */}
      <div className="d-flex align-items-center gap-2 mt-3 pt-3" style={{ borderTop: "1px solid var(--color-border)" }}>
        <span
          className="stat-trend"
          style={{
            background: "rgba(34,197,94,.1)",
            color: "#16A34A",
          }}
        >
          <i className="bi bi-arrow-up-short" style={{ fontSize: "1rem" }} />
          Active
        </span>
        <span style={{ fontSize: ".72rem", color: "var(--color-text-muted)" }}>
          Updated just now
        </span>
      </div>

    </div>
  );
};

export default DashboardCard;