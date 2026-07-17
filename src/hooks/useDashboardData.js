import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchDashboardData } from '../api/client'
import { PARAMETER_ORDER } from '../data/cropMeta'

const POLL_INTERVAL_MS = 15000

export function useDashboardData() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('connecting') // connecting | live | error
  const [errorMessage, setErrorMessage] = useState(null)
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
      setErrorMessage(null)
      setLastUpdated(new Date())
      if (payload.recommendedCrop) setRecommendation(payload.recommendedCrop)
    } catch (err) {
      if (err?.name === 'AbortError') return
      setStatus('error')
      setErrorMessage(err?.message || 'Unable to reach the field gateway.')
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
      const payload = await fetchDashboardData()
      setData(payload)
      setStatus('live')
      setErrorMessage(null)
      setLastUpdated(new Date())
      setRecommendation(payload.recommendedCrop)
    } catch (err) {
      setStatus('error')
      setErrorMessage(err?.message || 'Unable to reach the field gateway.')
    } finally {
      setIsRecommending(false)
    }
  }, [])

  return {
    data,
    status,
    errorMessage,
    lastUpdated,
    isRecommending,
    recommendation,
    generateRecommendation,
    refresh: load,
    parameterOrder: PARAMETER_ORDER,
  }
}

