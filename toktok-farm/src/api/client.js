// Central API client for the TokTok Farm Flask gateway.
// All requests attach an Authorization: Bearer <token> header.

export const API_BASE_URL = "http://127.0.0.1:5000";
export const DASHBOARD_ENDPOINT = `${API_BASE_URL}/api/dashboard-data`;

const TOKEN_STORAGE_KEY = "toktok_farm_session_token";

export function getSessionToken() {
  let token = null;
  try {
    token = window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch (err) {
    token = null;
  }
  if (!token) {
    token = `demo-session-${Math.random().toString(36).slice(2, 10)}`;
    try {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } catch (err) {
      /* storage unavailable, fall through with in-memory token */
    }
  }
  return token;
}

/**
 * Fetches the combined dashboard payload from the Flask API gateway.
 */
export async function fetchDashboardData({ signal } = {}) {
  const token = getSessionToken();

  const response = await fetch(DASHBOARD_ENDPOINT, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    signal,
  });

  if (response.status === 401 || response.status === 403) {
    throw new AuthError("Session unauthorized. Reconnect to continue.");
  }

  if (!response.ok) {
    throw new Error(`Gateway responded with status ${response.status}`);
  }

  const payload = await response.json();
  return normalizeDashboardPayload(payload);
}

export class AuthError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuthError";
  }
}

function normalizeDashboardPayload(payload) {
  const latest = payload?.latest_reading ?? {};
  const rawHistory = payload?.history;

  // Firebase RTDB returns an object keyed by push-id when the backend
  // hasn't converted it to an array yet. Handle both shapes defensively.
  const historyEntries = Array.isArray(rawHistory)
    ? rawHistory
    : rawHistory && typeof rawHistory === "object"
      ? Object.entries(rawHistory).map(([key, value]) => ({
          timestamp: key,
          ...value,
        }))
      : [];

  const latestReading = normalizeReading(latest);
  if (latestReading.rainfall == null) {
    latestReading.rainfall = numberOrNull(payload?.rainfall_mm_last_90_days);
  }

  return {
    latestReading,
    rainfallUsedForPrediction: numberOrNull(
      payload?.rainfall_used_for_prediction,
    ),
    recommendedCrop: payload?.recommended_crop ?? null,
    history: historyEntries.map((entry) => ({
      timestamp: entry.timestamp ?? entry.time ?? entry.date ?? null,
      ...normalizeReading(entry),
    })),
  };
}

// Firebase stores readings with different field names than the dashboard
// uses internally. Map every known naming variant so either shape works.
function normalizeReading(reading) {
  return {
    N: numberOrNull(reading.N ?? reading.nitrogen),
    P: numberOrNull(reading.P ?? reading.phosphorus),
    K: numberOrNull(reading.K ?? reading.potassium),
    temperature: numberOrNull(reading.temperature),
    humidity: numberOrNull(reading.humidity),
    ph: numberOrNull(reading.ph ?? reading.pH ?? reading.soil_ph),
    rainfall: numberOrNull(reading.rainfall),
  };
}

function numberOrNull(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
