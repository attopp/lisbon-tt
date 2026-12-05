import { SEND_URL, SEND_ENABLED } from './config.js'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

// Apps Script does not return CORS headers, so the request goes out as
// no-cors: we cannot read the answer, only tell that it reached Google.
export async function sendTickets() {
  if (!SEND_ENABLED) {
    await wait(1200)
    return true
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      await fetch(SEND_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ at: new Date().toISOString() }),
      })
      return true
    } catch {
      await wait(1500 * (attempt + 1))
    }
  }
  return false
}
