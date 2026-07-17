import { useState } from "react";
import { Sprout, Menu, X, ShieldCheck } from "lucide-react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "analytics", label: "Analytics" },
  { id: "about", label: "About" },
];

export default function Navbar({ activeTab, onNavigate, connectionStatus }) {
  const [open, setOpen] = useState(false);

  const handleNavigate = (id) => {
    onNavigate(id);
    setOpen(false);
  };

  return (
    <header style={styles.header}>
      <div className="container" style={styles.inner}>
        <button
          style={styles.brand}
          onClick={() => handleNavigate("home")}
          aria-label="TokTok Farm home"
        >
          <span style={styles.brandIcon}>
            <Sprout size={20} strokeWidth={2.25} color="#0e9f6e" />
          </span>
          <span style={styles.brandText}>
            TokTok Farm
            {/* <span style={styles.brandSub}>· TokTok Farm</span> */}
          </span>
        </button>

        <nav
          className="desktop-only"
          style={styles.navDesktop}
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavigate(link.id)}
              style={{
                ...styles.navLink,
                ...(activeTab === link.id ? styles.navLinkActive : {}),
              }}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div style={styles.rightGroup}>
          <SecurityBadge status={connectionStatus} className="desktop-only" />
          <button
            className="mobile-only-burger"
            style={styles.burger}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div style={styles.mobilePanel}>
          <nav style={styles.navMobile} aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavigate(link.id)}
                style={{
                  ...styles.navLinkMobile,
                  ...(activeTab === link.id ? styles.navLinkMobileActive : {}),
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div style={{ padding: "4px 4px 14px" }}>
            <SecurityBadge status={connectionStatus} />
          </div>
        </div>
      )}

      <style>{`
        .mobile-only-burger { display: none; }
        @media (max-width: 860px) {
          .desktop-only { display: none !important; }
          .mobile-only-burger { display: inline-flex !important; }
        }
        @media (min-width: 861px) {
          .mobile-nav-panel { display: none !important; }
        }
      `}</style>
    </header>
  );
}

function SecurityBadge({ status = "connecting", className = "" }) {
  const meta = {
    live: { text: "Session verified", dot: "#0e9f6e" },
    demo: { text: "Demo data logging", dot: "#e2a13d" },
    connecting: { text: "Verifying session", dot: "#93998a" },
    error: { text: "Session unverified", dot: "#d9534f" },
  }[status] ?? { text: "Verifying session", dot: "#93998a" };

  return (
    <div className={className} style={styles.badge}>
      {status == "verified" && (
        <ShieldCheck size={14} color={meta.dot} strokeWidth={2.25} />
      )}
      {/* <ShieldCheck size={14} color={meta.dot} strokeWidth={2.25} /> */}
      <span style={styles.badgeText}>{meta.text}</span>
      <span style={{ ...styles.badgeDot, background: meta.dot }} />
    </div>
  );
}

const styles = {
  header: {
    position: "sticky",
    top: 0,
    zIndex: 40,
    background: "rgba(255,255,255,0.86)",
    backdropFilter: "blur(10px)",
    borderBottom: "1px solid var(--color-border)",
  },
  inner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 68,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "none",
    border: "none",
    padding: 0,
  },
  brandIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    background: "var(--color-emerald-soft)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  brandText: {
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    fontSize: 18.5,
    color: "var(--color-ink)",
    display: "flex",
    alignItems: "baseline",
    gap: 6,
  },
  brandSub: {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    fontWeight: 500,
    color: "var(--color-ink-faint)",
    letterSpacing: "0.03em",
  },
  navDesktop: {
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  navLink: {
    background: "none",
    border: "none",
    padding: "8px 16px",
    borderRadius: 999,
    fontSize: 14.5,
    fontWeight: 500,
    color: "var(--color-ink-muted)",
    transition: "all 0.15s ease",
  },
  navLinkActive: {
    background: "var(--color-surface-alt)",
    color: "var(--color-ink)",
    fontWeight: 600,
  },
  rightGroup: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  badge: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    padding: "7px 12px 7px 10px",
    borderRadius: 999,
    border: "1px solid var(--color-border)",
    background: "var(--color-surface)",
  },
  badgeText: {
    fontSize: 12.5,
    fontWeight: 600,
    color: "var(--color-ink-muted)",
    fontFamily: "var(--font-body)",
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
  },
  burger: {
    display: "none",
    background: "var(--color-surface)",
    border: "1px solid var(--color-border)",
    borderRadius: 10,
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
  },
  mobilePanel: {
    borderTop: "1px solid var(--color-border)",
    background: "#fff",
    padding: "10px 20px 4px",
  },
  navMobile: {
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  navLinkMobile: {
    textAlign: "left",
    background: "none",
    border: "none",
    padding: "13px 8px",
    borderRadius: 10,
    fontSize: 15.5,
    fontWeight: 500,
    color: "var(--color-ink-muted)",
    borderBottom: "1px solid var(--color-surface-alt)",
  },
  navLinkMobileActive: {
    color: "var(--color-emerald-deep)",
    fontWeight: 700,
  },
};
