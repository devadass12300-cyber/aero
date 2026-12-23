// Optional FastAPI backend client.
// AeroNexus runs standalone with localStorage by default so presentations never break.
// Set VITE_API_BASE_URL (e.g. http://127.0.0.1:8000) to probe or sync with FastAPI.

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

export async function checkBackendHealth() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1600);
    const res = await fetch(`${API_BASE}/api/health`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return { online: false };
    const data = await res.json();
    return { online: true, data };
  } catch {
    return { online: false };
  }
}

export async function runBackendAgents() {
  const res = await fetch(`${API_BASE}/api/agents/run`, { method: 'POST' });
  if (!res.ok) throw new Error('Backend agent endpoint failed');
  return res.json();
}
