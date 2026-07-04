export interface RunResult {
  output: string
  error: string
}

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

export async function runCode(language: string, code: string): Promise<RunResult> {
  const res = await fetch(`${API_BASE_URL}/run`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ language, code }),
  })

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`)
  }

  return res.json()
}
