const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

// Store token in memory (or localStorage in your own environment)
let authToken: string | null = null

export const setToken = (token: string) => { authToken = token }
export const getToken = () => authToken
export const clearToken = () => { authToken = null }

export async function apiPost(endpoint: string, body: object) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || "Request failed")
  return data
}

export async function apiGet(endpoint: string) {
  const res = await fetch(`${BASE_URL}${endpoint}?token=${authToken}`, {
    headers: { "Content-Type": "application/json" },
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.detail || "Request failed")
  return data
}