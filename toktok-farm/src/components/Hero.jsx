import ConnectionPulse from "./ConnectionPulse";
import greenImage from "../../public/green.jpg";

export default function Hero({ status, lastUpdated }) {
  return (
    <section style={styles.section}>
      <div className="container hero-grid">
        <div>
          <h1 style={styles.headline}>
            Smart farming for
            <br />
            better yields.
          </h1>
          <p style={styles.sub}>
            TokTok Farm reads nitrogen, phosphorus, potassium, temperature,
            humidity,and rainfall straight from your field sensors, then
            recommends the crop your soil is actually ready to grow.
          </p>
          <div style={styles.pulseRow}>
            <ConnectionPulse status={status} lastUpdated={lastUpdated} />
          </div>
        </div>

        <div style={styles.artWrap} aria-hidden="true">
          <img src={greenImage} alt="green leaves" width="100%" />
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "64px 0 40px",
  },
  headline: {
    fontSize: "clamp(36px, 5vw, 56px)",
    lineHeight: 1.06,
    color: "var(--color-ink)",
    marginBottom: 22,
  },
  sub: {
    fontSize: 17,
    maxWidth: 520,
    marginBottom: 30,
  },
  pulseRow: {
    padding: "14px 18px",
    background: "var(--color-surface)",
    border: "1px solid var(--color-border)",
    borderRadius: 999,
    display: "inline-flex",
  },
  artWrap: {
    borderRadius: "var(--radius-lg)",
    overflow: "hidden",
    border: "1px solid var(--color-border)",
    boxShadow: "var(--shadow-card)",
  },
};
