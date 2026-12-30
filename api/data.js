// Cloud save for the spending plan.
// Needs, in Vercel → Settings → Environment Variables:
//   KV_REST_API_URL, KV_REST_API_TOKEN  (added for you by the Upstash Redis integration)
//   SYNC_PASSCODE                        (any passcode you choose; you type the same one in the app)
// GET  /api/data  -> { data, updatedAt }
// PUT  /api/data  <- { data, updatedAt }   (rejected with 409 + the newer copy if the cloud is newer)

const KEY = 'spending-plan'
const MAX_BYTES = 500000

async function redis(url, token, command, value) {
  const r = await fetch(`${url}/${command}/${KEY}`, {
    method: value === undefined ? 'GET' : 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: value,
  })
  if (!r.ok) throw new Error(`Redis ${command} failed: ${r.status}`)
  return r.json()
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
  const passcode = process.env.SYNC_PASSCODE
  if (!url || !token || !passcode) return res.status(500).json({ error: 'not-configured' })
  if (req.headers['x-passcode'] !== passcode) return res.status(401).json({ error: 'wrong-passcode' })

  try {
    const current = await redis(url, token, 'get')
    const stored = current.result ? JSON.parse(current.result) : { data: null, updatedAt: 0 }

    if (req.method === 'GET') return res.status(200).json(stored)

    if (req.method === 'PUT') {
      let body = req.body
      if (typeof body === 'string') { try { body = JSON.parse(body) } catch { body = null } }
      if (!body || typeof body !== 'object' || !body.data || typeof body.updatedAt !== 'number') {
        return res.status(400).json({ error: 'bad-body' })
      }
      const text = JSON.stringify({ data: body.data, updatedAt: body.updatedAt })
      if (text.length > MAX_BYTES) return res.status(413).json({ error: 'too-large' })
      if (stored.updatedAt > body.updatedAt) return res.status(409).json(stored) // another device saved later
      await redis(url, token, 'set', text)
      return res.status(200).json({ ok: true, updatedAt: body.updatedAt })
    }

    res.setHeader('Allow', 'GET, PUT')
    return res.status(405).json({ error: 'method-not-allowed' })
  } catch (e) {
    return res.status(502).json({ error: 'storage-unreachable' })
  }
}
