const configuredApiUrl = (import.meta.env.VITE_API_URL ?? 'http://localhost:5001').replace(/\/+$/, '')
const API_URL = configuredApiUrl.endsWith('/api/v1') ? configuredApiUrl : `${configuredApiUrl}/api/v1`

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...init.headers,
    },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as { error?: string; details?: Record<string, unknown> }
    const details = body.details
      ? Object.entries(body.details).flatMap(([field, messages]) => Array.isArray(messages) ? messages.map((message) => `${field}: ${String(message)}`) : []).join('; ')
      : ''
    throw new Error(details ? `${body.error ?? 'Request failed'} — ${details}` : body.error ?? `Request failed (${response.status})`)
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}
