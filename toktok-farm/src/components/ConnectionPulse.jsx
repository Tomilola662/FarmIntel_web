// The "Field Pulse" — TokTok Farm's signature visual: a continuous
// heartbeat-style trace that stands in for a live sensor telemetry stream.

export default function ConnectionPulse({
  status = "connecting",
  lastUpdated,
}) {
  const meta = {
    live: {
      color: "#0e9f6e",
      label: "Fetching Live Data",
      sub: "Connected to gateway",
    },
    demo: {
      color: "#e2a13d",
      label: "Demo telemetry stream",
      sub: "Gateway offline — showing sample data",
    },
    connecting: {
      color: "#93998a",
      label: "Establishing connection",
      sub: "Reaching field gateway…",
    },
    error: {
      color: "#d9534f",
      label: "Connection lost",
      sub: "Retrying automatically",
    },
  }[status] ?? { color: "#93998a", label: "Establishing connection", sub: "" };

  return (
    <div style={styles.wrap}>
      <svg
        width="120"
        height="36"
        viewBox="0 0 120 36"
        fill="none"
        aria-hidden="true"
      >
        <polyline
          points="0,18 22,18 30,6 38,30 46,12 54,24 62,18 120,18"
          stroke="var(--color-border-strong)"
          strokeWidth="1.5"
          fill="none"
        />
        <polyline
          points="0,18 22,18 30,6 38,30 46,12 54,24 62,18 120,18"
          stroke={meta.color}
          strokeWidth="2"
          fill="none"
          strokeDasharray="90 300"
          style={{ animation: "pulse-travel 2.6s linear infinite" }}
        />
        <circle cx="62" cy="18" r="3.4" fill={meta.color}>
          <animate
            attributeName="r"
            values="3.4;5.5;3.4"
            dur="1.8s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="1;0.55;1"
            dur="1.8s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
      <div>
        <div
          style={{
            ...styles.label,
            color:
              meta.color === "#93998a"
                ? "var(--color-ink-muted)"
                : "var(--color-ink)",
          }}
        >
          {meta.label}
        </div>
        <div style={styles.sub}>
          {meta.sub}
          {lastUpdated ? ` · updated ${formatTime(lastUpdated)}` : ""}
        </div>
      </div>
      <style>{`
        @keyframes pulse-travel {
          0% { stroke-dashoffset: 390; }
          100% { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
}

function formatTime(date) {
  try {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}

const styles = {
  wrap: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  label: {
    fontSize: 13.5,
    fontWeight: 700,
    lineHeight: 1.3,
  },
  sub: {
    fontSize: 12,
    color: "var(--color-ink-faint)",
    fontFamily: "var(--font-mono)",
  },
};
