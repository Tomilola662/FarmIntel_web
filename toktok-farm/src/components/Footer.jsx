import { Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.inner}>
        <div style={styles.brand}>
          <Sprout size={16} color="var(--color-emerald-deep)" />
          TokTok Farm
        </div>
        <div style={styles.meta}>
          Gateway: 127.0.0.1:5000/api/dashboard-data
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    borderTop: "1px solid var(--color-border)",
    padding: "22px 0",
  },
  inner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 13,
    fontWeight: 600,
    color: "var(--color-ink-muted)",
  },
  meta: {
    fontFamily: "var(--font-mono)",
    fontSize: 11.5,
    color: "var(--color-ink-faint)",
  },
};
