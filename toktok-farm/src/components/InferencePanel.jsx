import { Loader2, Boxes, Cannabis } from "lucide-react";
import RecommendationShowcase from "./RecommendationShowcase";
import { SectionHeading } from "./SensorGrid";

export default function InferencePanel({
  isRecommending,
  recommendation,
  onGenerate,
  hasReading,
}) {
  return (
    <section style={{ padding: "8px 0 60px" }}>
      <div className="container">
        <SectionHeading
          eyebrow="Crop Reccomendation"
          title="Generate a crop recommendation"
          description="Run the current sensor snapshot through the classification model trained on Crop_recommendation.csv."
        />

        <div className="card" style={styles.panel}>
          <div style={styles.panelLeft}>
            <span style={styles.cpuIcon}>
              <Cannabis />
            </span>
            <div>
              <div style={styles.panelTitle}>Ready for Crop Reccomendation</div>
              <div style={styles.panelSub}>
                {hasReading
                  ? "Using the latest N, P, K, temperature, humidity, and rainfall values."
                  : "Waiting for a sensor data…"}
              </div>
            </div>
          </div>

          <button
            className="btn btn-primary"
            onClick={onGenerate}
            disabled={isRecommending || !hasReading}
            style={{ minWidth: 236 }}
          >
            {isRecommending ? (
              <>
                <Loader2 size={16} className="spin" />
                Generating recommendation
              </>
            ) : (
              <>
                <Boxes size={16} />
                Generate Crop Recommendation
              </>
            )}
          </button>
        </div>

        <RecommendationShowcase
          isRecommending={isRecommending}
          recommendation={recommendation}
        />
      </div>

      <style>{`
        .spin { animation: spin 0.9s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}

const styles = {
  panel: {
    marginTop: 24,
    padding: "22px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
    flexWrap: "wrap",
  },
  panelLeft: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  cpuIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: "var(--color-emerald-soft)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  panelTitle: {
    fontWeight: 700,
    fontSize: 15,
    color: "var(--color-ink)",
    marginBottom: 2,
  },
  panelSub: {
    fontSize: 13.5,
    color: "var(--color-ink-muted)",
    maxWidth: 420,
  },
};
