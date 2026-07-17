import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { PARAMETER_META } from '../data/cropMeta'

export default function TrendChart({ paramKey, history }) {
  const meta = PARAMETER_META[paramKey]
  const points = history.map((entry) => ({
    time: formatTick(entry.timestamp),
    value: entry[paramKey],
  }))
  const latest = points[points.length - 1]?.value

  return (
    <div className="card" style={styles.card}>
      <div style={styles.header}>
        <div>
          <div style={styles.title}>{meta.label}</div>
          <div style={styles.desc}>{meta.description}</div>
        </div>
        <div style={styles.latest}>
          {latest != null ? latest.toFixed(1) : '—'}
          <span style={styles.latestUnit}>{meta.unit}</span>
        </div>
      </div>

      <div style={{ width: '100%', height: 150 }}>
        <ResponsiveContainer>
          <LineChart data={points} margin={{ top: 8, right: 10, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="#eef0ea" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fontSize: 10.5, fill: '#93998a', fontFamily: 'var(--font-mono)' }}
              axisLine={{ stroke: '#e6e8e2' }}
              tickLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              tick={{ fontSize: 10.5, fill: '#93998a', fontFamily: 'var(--font-mono)' }}
              axisLine={false}
              tickLine={false}
              width={38}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: '1px solid #e6e8e2',
                fontSize: 12.5,
                fontFamily: 'var(--font-body)',
                boxShadow: '0 8px 24px -12px rgba(23,27,21,0.2)',
              }}
              formatter={(value) => [`${Number(value).toFixed(2)} ${meta.unit}`, meta.label]}
              labelStyle={{ color: '#93998a', fontSize: 11 }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#0e9f6e"
              strokeWidth={2.2}
              dot={false}
              activeDot={{ r: 4, fill: '#0e9f6e' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function formatTick(timestamp) {
  if (!timestamp) return ''
  const d = new Date(timestamp)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const styles = {
  card: {
    padding: '20px 20px 12px',
  },
  header: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  title: {
    fontWeight: 700,
    fontSize: 15,
    color: 'var(--color-ink)',
  },
  desc: {
    fontSize: 12.5,
    color: 'var(--color-ink-faint)',
  },
  latest: {
    fontFamily: 'var(--font-mono)',
    fontSize: 19,
    fontWeight: 600,
    color: 'var(--color-emerald-deep)',
  },
  latestUnit: {
    fontSize: 11,
    color: 'var(--color-ink-faint)',
    marginLeft: 4,
  },
}
