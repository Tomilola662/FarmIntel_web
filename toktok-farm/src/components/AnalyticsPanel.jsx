import TrendChart from "./TrendChart";
import { SectionHeading } from "./SensorGrid";

export default function AnalyticsPanel({ history, parameterOrder, status }) {
  const hasHistory = Array.isArray(history) && history.length > 0;

  return (
    <section style={{ padding: "52px 0 80px" }}>
      <div className="container">
        <SectionHeading
          eyebrow="Analytics & Trends"
          title="Historical parameter trends"
          // description="Each sensor parameter charted on its own timeline, pulled from the gateway's history log."
        />

        {status === "demo" && (
          <div style={styles.notice}>
            Showing sample sensor data — connect the Flask gateway at
            127.0.0.1:5000 for live history.
          </div>
        )}

        {hasHistory ? (
          <div className="analytics-grid" style={{ marginTop: 24 }}>
            {parameterOrder.map((key) => (
              <TrendChart key={key} paramKey={key} history={history} />
            ))}
          </div>
        ) : (
          <div style={styles.empty}>No historical data available yet.</div>
        )}
      </div>
    </section>
  );
}

const styles = {
  notice: {
    marginTop: 18,
    padding: "11px 16px",
    background: "#fdf6e8",
    border: "1px solid #f0dfae",
    borderRadius: 10,
    fontSize: 13,
    color: "#8a6b1f",
    display: "inline-block",
  },
  empty: {
    marginTop: 24,
    padding: "40px",
    textAlign: "center",
    color: "var(--color-ink-muted)",
    border: "1px dashed var(--color-border-strong)",
    borderRadius: "var(--radius-md)",
  },
};
