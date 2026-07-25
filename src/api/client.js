// Central API client for the TokTok Farm Flask gateway.
// All requests attach an Authorization: Bearer <token> header.

export const API_BASE_URL = "https://farmintel-flask.onrender.com";
export const DASHBOARD_ENDPOINT = `${API_BASE_URL}/api/dashboard-data`;

const TOKEN_STORAGE_KEY = "toktok_farm_session_token";

// In a production build this would come from a real auth flow (login form,
// OAuth redirect, etc). For this dashboard we seed a session token so every
// outbound request is authorized against the gateway out of the box.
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
 * Expected shape:
 * {
 *   latest_reading: { N, P, K, temperature, humidity, ph, rainfall },
 *   recommended_crop: "rice",
 *   history: [{ timestamp, N, P, K, temperature, humidity, ph, rainfall }, ...]
 * }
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
  const history = Array.isArray(payload?.history) ? payload.history : [];

  return {
    latestReading: {
      N: numberOrNull(latest.nitrogen),
      P: numberOrNull(latest.phosphorus),
      K: numberOrNull(latest.potassium),
      temperature: numberOrNull(latest.temperature),
      humidity: numberOrNull(latest.humidity),
      rainfall: numberOrNull(latest.rainfall),
    },
    recommendedCrop: payload?.recommended_crop ?? null,
    history: history.map((entry) => ({
      timestamp: entry.timestamp ?? entry.time ?? entry.date ?? null,
      N: numberOrNull(entry.nitrogen),
      P: numberOrNull(entry.phosphorus),
      K: numberOrNull(entry.potassium),
      temperature: numberOrNull(entry.temperature),
      humidity: numberOrNull(entry.humidity),
      rainfall: numberOrNull(entry.rainfall),
    })),
  };
}

function numberOrNull(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
