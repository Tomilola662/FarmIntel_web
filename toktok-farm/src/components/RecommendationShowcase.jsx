import { Leaf, Wheat, Bean, Coffee } from 'lucide-react'
import { getCropMeta } from '../data/cropMeta'

const CATEGORY_ICON = {
  Cereal: Wheat,
  Legume: Bean,
  Fruit: Leaf,
  'Cash Crop': Coffee,
}

export default function RecommendationShowcase({ isRecommending, recommendation }) {
  if (!isRecommending && !recommendation) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyGlyph}>
          <Leaf size={22} color="var(--color-ink-faint)" />
        </div>
        <div>
          <div style={styles.emptyTitle}>No recommendation yet</div>
          <div style={styles.emptySub}>Run the inference engine above to see your best-fit crop.</div>
        </div>
      </div>
    )
  }

  if (isRecommending) {
    return (
      <div style={styles.loading}>
        <div style={styles.loadingBar}>
          <div style={styles.loadingBarFill} />
        </div>
        <span style={styles.loadingText}>Scoring 22 crop profiles against your live readings…</span>
      </div>
    )
  }

  const meta = getCropMeta(recommendation)
  const Icon = CATEGORY_ICON[meta.category] ?? Leaf

  return (
    <div className="showcase-grid" style={{ marginTop: 18 }}>
      <div style={{ ...styles.showcase, borderColor: 'var(--color-border)' }}>
        <div style={styles.blob(meta.tone)} />
        <div style={styles.showcaseIconRow}>
          <span style={{ ...styles.showcaseIcon, background: `${meta.tone}17` }}>
            <Icon size={26} color={meta.tone} strokeWidth={2} />
          </span>
          <span className="eyebrow" style={{ color: meta.tone }}>{meta.category}</span>
        </div>
        <h3 style={styles.cropName}>{meta.label}</h3>
        <p style={styles.blurb}>{meta.blurb}</p>
      </div>

      <div style={styles.confidence}>
        <div style={styles.confidenceLabel}>Recommendation confidence</div>
        <ConfidenceMeter tone={meta.tone} />
        <ul style={styles.factors}>
          <FactorItem tone={meta.tone} text="Matched against 7 live sensor parameters" />
          <FactorItem tone={meta.tone} text="Cross-referenced with 22 trained crop profiles" />
          <FactorItem tone={meta.tone} text="Weighted by soil nutrient balance (N · P · K)" />
        </ul>
      </div>
    </div>
  )
}

function FactorItem({ tone, text }) {
  return (
    <li style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13.5, color: 'var(--color-ink-muted)' }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: tone, flexShrink: 0 }} />
      {text}
    </li>
  )
}

function ConfidenceMeter({ tone }) {
  return (
    <div style={{ display: 'flex', gap: 6, marginTop: 10, marginBottom: 16 }}>
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          style={{
            height: 26,
            flex: 1,
            borderRadius: 3,
            background: i < 8 ? tone : 'var(--color-surface-alt)',
            opacity: i < 8 ? 0.85 - i * 0.03 : 1,
          }}
        />
      ))}
    </div>
  )
}

const styles = {
  empty: {
    marginTop: 18,
    border: '1px dashed var(--color-border-strong)',
    borderRadius: 'var(--radius-md)',
    padding: '30px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    background: 'var(--color-surface)',
  },
  emptyGlyph: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: 'var(--color-surface-alt)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  emptyTitle: { fontWeight: 700, fontSize: 15, marginBottom: 2 },
  emptySub: { fontSize: 13.5, color: 'var(--color-ink-muted)' },
  loading: {
    marginTop: 18,
    padding: '30px 24px',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-md)',
    background: 'var(--color-surface)',
  },
  loadingBar: {
    height: 6,
    borderRadius: 999,
    background: 'var(--color-surface-alt)',
    overflow: 'hidden',
    marginBottom: 14,
  },
  loadingBarFill: {
    height: '100%',
    width: '40%',
    borderRadius: 999,
    background: 'var(--color-emerald)',
    animation: 'loading-slide 1.1s ease-in-out infinite',
  },
  loadingText: { fontSize: 13.5, color: 'var(--color-ink-muted)', fontFamily: 'var(--font-mono)' },
  showcase: {
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    padding: '32px 28px',
    background: '#fff',
  },
  blob: (tone) => ({
    position: 'absolute',
    top: -60,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: '42% 58% 60% 40% / 45% 40% 60% 55%',
    background: `${tone}14`,
    zIndex: 0,
  }),
  showcaseIconRow: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },
  showcaseIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cropName: {
    position: 'relative',
    fontSize: 34,
    marginBottom: 10,
  },
  blurb: {
    position: 'relative',
    fontSize: 14.5,
    maxWidth: 380,
  },
  confidence: {
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-lg)',
    padding: '28px 26px',
    background: 'var(--color-surface)',
  },
  confidenceLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--color-ink)',
  },
  factors: {
    margin: 0,
    padding: 0,
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
}
