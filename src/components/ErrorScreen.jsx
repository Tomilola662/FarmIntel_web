import { AlertTriangle, RefreshCw, Loader2 } from 'lucide-react'

export function ErrorScreen({ message, onRetry }) {
  return (
    <div style={styles.wrap}>
      <div style={styles.card}>
        <span style={styles.iconWrap}>
          <AlertTriangle size={22} color="var(--color-red)" strokeWidth={2} />
        </span>
        <h2 style={styles.title}>Can't reach the field gateway</h2>
        <p style={styles.message}>
          {message || 'The dashboard could not load live sensor data.'}
        </p>
        <div style={styles.hintBox}>
          <span className="eyebrow" style={{ marginBottom: 6, display: 'block' }}>Checklist</span>
          <ul style={styles.hintList}>
            <li>Flask server is running at 127.0.0.1:5000</li>
            <li>Firebase credentials and database URL are correct</li>
            <li>CORS is enabled for this origin</li>
          </ul>
        </div>
        <button className="btn btn-primary" onClick={onRetry} style={{ marginTop: 22 }}>
          <RefreshCw size={16} />
          Retry connection
        </button>
      </div>
    </div>
  )
}

export function LoadingScreen() {
  return (
    <div style={styles.wrap}>
      <div style={{ ...styles.card, alignItems: 'center', textAlign: 'center' }}>
        <Loader2 size={26} color="var(--color-emerald-deep)" className="spin" />
        <h2 style={{ ...styles.title, marginTop: 16 }}>Connecting to field gateway…</h2>
        <p style={styles.message}>Fetching live telemetry from the sensor network.</p>
      </div>
      <style>{`
        .spin { animation: spin 0.9s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}

const styles = {
  wrap: {
    minHeight: '70vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px',
  },
  card: {
    maxWidth: 420,
    width: '100%',
    background: '#fff',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    padding: '32px 28px',
    display: 'flex',
    flexDirection: 'column',
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: '#fdeceb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    marginBottom: 18,
  },
  hintBox: {
    background: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: 12,
    padding: '14px 16px',
  },
  hintList: {
    margin: 0,
    paddingLeft: 18,
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
    fontSize: 13,
    color: 'var(--color-ink-muted)',
  },
}
