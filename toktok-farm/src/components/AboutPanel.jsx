import { Radio, BrainCircuit, ShieldCheck } from "lucide-react";
import { SectionHeading } from "./SensorGrid";
import { PARAMETER_META, PARAMETER_ORDER, CROP_META } from "../data/cropMeta";

const PILLARS = [
  {
    icon: Radio,
    title: "Field data",
    text: "Soil and weather sensors transmit nitrogen, phosphorus, potassium, temperature, moisture and humidity to the gateway at specified intervals.",
  },
  {
    icon: BrainCircuit,
    title: "Crop Reccomendation",
    text: "The Flask gateway scores the latest reading against a model trained on 22 crop profiles from Crop_recommendation.csv.",
  },
  {
    icon: ShieldCheck,
    title: "Authorized access",
    text: "Every request to the gateway carries a Bearer session token, so telemetry and recommendations stay scoped to your farm.",
  },
];

export default function AboutPanel() {
  return (
    <section style={{ padding: "52px 0 80px" }}>
      <div className="container">
        <SectionHeading
          eyebrow="About TokTok Farm"
          title="How the recommendation system works"
          description="AgriSmart pairs live IoT telemetry with a classification model to tell you which crop your soil is ready for, right now."
        />

        <div className="about-grid" style={{ marginTop: 28 }}>
          {PILLARS.map((p) => (
            <div key={p.title} className="card" style={styles.pillar}>
              <span style={styles.pillarIcon}>
                <p.icon
                  size={19}
                  color="var(--color-emerald-deep)"
                  strokeWidth={2}
                />
              </span>
              <div style={styles.pillarTitle}>{p.title}</div>
              <p style={{ fontSize: 13.5 }}>{p.text}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48 }}>
          <div style={styles.subhead}>Tracked parameters</div>
          <div style={styles.chipRow}>
            {PARAMETER_ORDER.map((key) => (
              <span key={key} style={styles.chip}>
                {PARAMETER_META[key].label}{" "}
                <span style={styles.chipUnit}>{PARAMETER_META[key].unit}</span>
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 34 }}>
          <div style={styles.subhead}>
            Supported crop classifications ({Object.keys(CROP_META).length})
          </div>
          <div style={styles.chipRow}>
            {Object.values(CROP_META).map((c) => (
              <span
                key={c.label}
                style={{ ...styles.chip, borderColor: `${c.tone}40` }}
              >
                {c.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  pillar: {
    padding: "22px 20px",
  },
  pillarIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    background: "var(--color-emerald-soft)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  pillarTitle: {
    fontWeight: 700,
    fontSize: 15,
    marginBottom: 6,
    color: "var(--color-ink)",
  },
  subhead: {
    fontSize: 13,
    fontWeight: 700,
    color: "var(--color-ink)",
    marginBottom: 12,
  },
  chipRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    fontSize: 12.5,
    fontFamily: "var(--font-mono)",
    padding: "7px 12px",
    borderRadius: 999,
    border: "1px solid var(--color-border)",
    background: "var(--color-surface)",
    color: "var(--color-ink-muted)",
  },
  chipUnit: {
    color: "var(--color-ink-faint)",
  },
};
