import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchDashboardData } from '../api/client'
import { PARAMETER_ORDER } from '../data/cropMeta'

const POLL_INTERVAL_MS = 15000

/**
 * Builds a plausible demo payload so the interface stays fully alive
 * even before the Flask gateway (http://127.0.0.1:5000) is running.
 */
function buildDemoPayload() {
  const now = Date.now()
  const baseline = { N: 78, P: 46, K: 42, temperature: 26.4, humidity: 71, ph: 6.4, rainfall: 152 }

  const history = Array.from({ length: 14 }).map((_, i) => {
    const t = new Date(now - (13 - i) * 60 * 60 * 1000)
    const jitter = (amp) => (Math.random() - 0.5) * amp
    return {
      timestamp: t.toISOString(),
      N: Math.max(0, baseline.N + jitter(14) + Math.sin(i / 2) * 4),
      P: Math.max(0, baseline.P + jitter(10)),
      K: Math.max(0, baseline.K + jitter(10)),
      temperature: Math.max(0, baseline.temperature + jitter(3)),
      humidity: Math.min(100, Math.max(0, baseline.humidity + jitter(8))),
      ph: Math.max(0, baseline.ph + jitter(0.6)),
      rainfall: Math.max(0, baseline.rainfall + jitter(30)),
    }
  })

  const latest_reading = history[history.length - 1]

  return {
    latest_reading,
    recommended_crop: null,
    history,
    __demo: true,
  }
}

export function useDashboardData() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('connecting') // connecting | live | demo | error
  const [isRecommending, setIsRecommending] = useState(false)
  const [recommendation, setRecommendation] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const abortRef = useRef(null)

  const load = useCallback(async () => {
    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    try {
      const payload = await fetchDashboardData({ signal: controller.signal })
      setData(payload)
      setStatus('live')
      setLastUpdated(new Date())
      if (payload.recommendedCrop) setRecommendation(payload.recommendedCrop)
    } catch (err) {
      if (err?.name === 'AbortError') return
      // Backend not reachable yet — fall back to demo telemetry so the
      // dashboard still feels alive during design/dev review.
      const demo = buildDemoPayload()
      setData({
        latestReading: demo.latest_reading,
        recommendedCrop: null,
        history: demo.history,
      })
      setStatus('demo')
      setLastUpdated(new Date())
    }
  }, [])

  useEffect(() => {
    load()
    const interval = setInterval(load, POLL_INTERVAL_MS)
    return () => {
      clearInterval(interval)
      if (abortRef.current) abortRef.current.abort()
    }
  }, [load])

  const generateRecommendation = useCallback(async () => {
    setIsRecommending(true)
    setRecommendation(null)
    try {
      // Prefer whatever the gateway already computed alongside telemetry.
      await new Promise((resolve) => setTimeout(resolve, 1100))
      if (data?.recommendedCrop) {
        setRecommendation(data.recommendedCrop)
      } else {
        setRecommendation(heuristicCropGuess(data?.latestReading))
      }
    } finally {
      setIsRecommending(false)
    }
  }, [data])

  return {
    data,
    status,
    lastUpdated,
    isRecommending,
    recommendation,
    generateRecommendation,
    refresh: load,
    parameterOrder: PARAMETER_ORDER,
  }
}

// Lightweight offline heuristic — only used when the gateway hasn't yet
// returned a recommended_crop, purely to keep the demo interactive.
function heuristicCropGuess(reading) {
  if (!reading) return 'rice'
  const { humidity = 0, temperature = 0, rainfall = 0, ph = 7 } = reading
  if (rainfall > 200 && humidity > 75) return 'rice'
  if (temperature > 28 && humidity < 50) return 'cotton'
  if (ph < 6 && rainfall > 150) return 'coffee'
  if (temperature < 22) return 'apple'
  if (humidity > 80) return 'jute'
  return 'maize'
}
