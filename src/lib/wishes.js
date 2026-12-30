// Penyimpanan ucapan: Supabase (REST) bila diisi, jika tidak hanya di perangkat ini.
const { supabaseUrl: URL_, supabaseKey: KEY } = window.PENGATURAN || {}
export const online = Boolean(URL_ && KEY)
const headers = { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }
const endpoint = `${URL_}/rest/v1/ucapan`

const local = () => { try { return JSON.parse(localStorage.getItem('ucapan')) || [] } catch { return [] } }

export async function ambilUcapan() {
  if (!online) return local()
  const res = await fetch(`${endpoint}?select=id,nama,pesan,hadir,created_at&order=created_at.desc&limit=100`, { headers })
  if (!res.ok) throw new Error('gagal memuat')
  return res.json()
}

export async function kirimUcapan(data) {
  const row = { ...data, id: crypto.randomUUID?.() ?? String(Date.now()), created_at: new Date().toISOString() }
  if (!online) {
    try { localStorage.setItem('ucapan', JSON.stringify([row, ...local()].slice(0, 100))) } catch { /* diabaikan */ }
    return row
  }
  const res = await fetch(endpoint, { method: 'POST', headers, body: JSON.stringify(data) })
  if (!res.ok) throw new Error('gagal mengirim')
  return row
}
