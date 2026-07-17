import { Flame, Droplets, CloudRain, Gauge, Wind, Sprout, Leaf } from 'lucide-react'
import { PARAMETER_META } from '../data/cropMeta'

const ICONS = {
  N: Sprout,
  P: Leaf,
  K: Gauge,
  temperature: Flame,
  humidity: Droplets,
  ph: Wind,
  rainfall: CloudRain,
}

export default function SensorCard({ paramKey, value, isLoading }) {
  const meta = PARAMETER_META[paramKey]
  const Icon = ICONS[paramKey] ?? Gauge

  return (
    <div className="card" style={styles.card}>
      <div style={styles.top}>
        <span style={styles.iconWrap}>
          <Icon size={17} color="var(--color-emerald-deep)" strokeWidth={2.1} />
        </span>
        <span style={styles.paramCode}>{meta.short}</span>
      </div>

      <div style={styles.valueRow}>
        {isLoading || value === null || value === undefined ? (
          <span style={styles.skeleton} />
        ) : (
          <span style={styles.value}>{formatValue(value)}</span>
        )}
        <span style={styles.unit}>{meta.unit}</span>
      </div>

      <div style={styles.label}>{meta.label}</div>
    </div>
  )
}

function formatValue(value) {
  if (Number.isInteger(value)) return value.toString()
  return value.toFixed(1)
}

const styles = {
  card: {
    padding: '18px 18px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    transition: 'box-shadow 0.2s ease, transform 0.2s ease',
  },
  top: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 9,
    background: 'var(--color-emerald-soft)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  paramCode: {
    fontFamily: 'var(--font-mono)',
    fontSize: 11,
    fontWeight: 600,
    color: 'var(--color-ink-faint)',
    letterSpacing: '0.06em',
  },
  valueRow: {
    display: 'flex',
    alignItems: 'baseline',
    gap: 6,
  },
  value: {
    fontFamily: 'var(--font-mono)',
    fontSize: 27,
    fontWeight: 600,
    color: 'var(--color-ink)',
    letterSpacing: '-0.02em',
  },
  unit: {
    fontFamily: 'var(--font-mono)',
    fontSize: 12.5,
    color: 'var(--color-ink-faint)',
  },
  skeleton: {
    display: 'inline-block',
    width: 58,
    height: 27,
    borderRadius: 6,
    background: 'linear-gradient(90deg, var(--color-surface-alt) 25%, var(--color-border) 50%, var(--color-surface-alt) 75%)',
    backgroundSize: '200% 100%',
    animation: 'shimmer 1.4s ease infinite',
  },
  label: {
    fontSize: 13,
    color: 'var(--color-ink-muted)',
    fontWeight: 500,
  },
}
