import TrendChart from "./TrendChart";
import { SectionHeading } from "./SensorGrid";

export default function AnalyticsPanel({ history, parameterOrder }) {
  const hasHistory = Array.isArray(history) && history.length > 0;

  return (
    <section style={{ padding: "52px 0 80px" }}>
      <div className="container">
        <SectionHeading title="Parameter trends" />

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
  empty: {
    marginTop: 24,
    padding: "40px",
    textAlign: "center",
    color: "var(--color-ink-muted)",
    border: "1px dashed var(--color-border-strong)",
    borderRadius: "var(--radius-md)",
  },
};
