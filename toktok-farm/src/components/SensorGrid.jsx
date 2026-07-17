import SensorCard from "./SensorCard";

export default function SensorGrid({
  latestReading,
  parameterOrder,
  isLoading,
}) {
  return (
    <section style={{ padding: "8px 0 44px" }}>
      <div className="container">
        <SectionHeading
          eyebrow="Live Readings"
          title="Latest Sensor Readings"
          description="Six parameters are streamed from the soil and weather sensors, This data is refreshed automatically."
        />
        <div className="sensor-grid" style={{ marginTop: 24 }}>
          {parameterOrder.map((key) => (
            <SensorCard
              key={key}
              paramKey={key}
              value={latestReading?.[key]}
              isLoading={isLoading}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  return (
    <div
      style={{
        textAlign: align,
        maxWidth: align === "center" ? 560 : 620,
        margin: align === "center" ? "0 auto" : 0,
      }}
    >
      <div className="eyebrow" style={{ marginBottom: 10 }}>
        {eyebrow}
      </div>
      <h2 style={{ fontSize: 27, marginBottom: description ? 8 : 0 }}>
        {title}
      </h2>
      {description && <p style={{ fontSize: 15 }}>{description}</p>}
    </div>
  );
}
