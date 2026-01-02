import { auth } from "./firebase"

// Compute API URL:
// - If `VITE_API_URL` is not provided, use the Vite proxy path `/api`.
// - If provided but does not include `/api` path, append `/api` so requests
//   reach the backend mount at `/api` (backend mounts routes under `/api`).
const rawApiUrl = import.meta.env.VITE_API_URL
let computedApiUrl = rawApiUrl ? rawApiUrl.replace(/\/$/, "") : "/api"
if (rawApiUrl && !rawApiUrl.includes("/api")) {
  computedApiUrl = `${rawApiUrl.replace(/\/$/, "")}/api`
}
export const API_URL = computedApiUrl
export const apiUrlConfigured = Boolean(import.meta.env.VITE_API_URL)

function joinUrl(base, endpoint) {
  const normalizedEndpoint = endpoint?.startsWith("/") ? endpoint : `/${endpoint}`
  return `${base}${normalizedEndpoint}`
}

export async function apiRequest(endpoint, options = {}) {
  // Normalize incoming headers so we can set values regardless of the incoming format
  const headers = new Headers(options.headers || {})
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json")

  if (!headers.has("Authorization") && auth?.currentUser) {
    try {
      const token = await auth.currentUser.getIdToken()
      headers.set("Authorization", `Bearer ${token}`)
    } catch {
      // If token retrieval fails, let the request proceed; backend will reject if needed.
    }
  }

  const res = await fetch(joinUrl(API_URL, endpoint), {
    ...options,
    headers,
  })

  const contentType = res.headers.get("content-type") || ""
  const isJson = contentType.includes("application/json")
  console.log("isJson:", isJson)
  const payload = isJson ? await res.json() : await res.text()
  console.log("data:", payload)

  if (!res.ok) {
    const message =
      (payload && typeof payload === "object" && (payload.message || payload.error)) ||
      `Request failed with ${res.status}`
    throw new Error(message)
  }

  return payload
}
