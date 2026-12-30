import { useEffect, useState } from 'react'
import { Send } from 'lucide-react'
import Reveal, { Title } from '../components/Reveal'
import { ambilUcapan, kirimUcapan, online } from '../lib/wishes'

const kosong = { nama: '', pesan: '', hadir: '', situs: '' }

export default function Wishes() {
  const [f, setF] = useState(kosong)
  const [list, setList] = useState([])
  const [status, setStatus] = useState('')
  const [sibuk, setSibuk] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  useEffect(() => { ambilUcapan().then(setList).catch(() => setStatus('Ucapan belum dapat dimuat.')) }, [])

  async function submit(e) {
    e.preventDefault()
    if (f.situs) return // honeypot: hanya bot yang mengisi
    const nama = f.nama.trim(), pesan = f.pesan.trim()
    if (nama.length < 2) return setStatus('Nama minimal 2 huruf.')
    if (pesan.length < 3) return setStatus('Tulis ucapan minimal 3 huruf.')
    if (!f.hadir) return setStatus('Pilih konfirmasi kehadiran.')
    if (/https?:|www\./i.test(nama + pesan)) return setStatus('Tautan tidak diperbolehkan.')
    let last = 0
    try { last = Number(localStorage.getItem('terakhir')) } catch { /* diabaikan */ }
    if (Date.now() - last < 30000) return setStatus('Mohon tunggu 30 detik sebelum mengirim lagi.')
    setSibuk(true); setStatus('')
    try {
      const row = await kirimUcapan({ nama, pesan, hadir: f.hadir === 'ya' })
      setList((l) => [row, ...l]); setF(kosong); setStatus('Terima kasih atas ucapan dan doanya 🌸')
      try { localStorage.setItem('terakhir', String(Date.now())) } catch { /* diabaikan */ }
    } catch { setStatus('Gagal mengirim. Periksa koneksi lalu coba lagi.') }
    setSibuk(false)
  }

  return (
    <section id="ucapan" className="section">
      <Title kecil="UCAPAN & DOA">WEDDING WISHES</Title>
      <Reveal>
        <form onSubmit={submit} className="card space-y-4" noValidate>
          <label className="block text-sm">Nama<input className="input" value={f.nama} onChange={set('nama')} maxLength={60} autoComplete="name" /></label>
          <label className="block text-sm">Ucapan dan doa<textarea className="input" rows={4} value={f.pesan} onChange={set('pesan')} maxLength={500} /></label>
          <fieldset className="text-sm">
            <legend className="mb-2">Konfirmasi kehadiran</legend>
            <div className="grid grid-cols-2 gap-2">
              {[['ya', 'Hadir'], ['tidak', 'Tidak dapat hadir']].map(([v, t]) => (
                <label key={v} className={`cursor-pointer rounded-xl border border-rose/40 px-2 py-3 text-center ${f.hadir === v ? 'bg-rose text-white' : 'bg-white/70'}`}>
                  <input type="radio" name="hadir" value={v} checked={f.hadir === v} onChange={set('hadir')} className="sr-only" />{t}
                </label>
              ))}
            </div>
          </fieldset>
          <input tabIndex={-1} autoComplete="off" value={f.situs} onChange={set('situs')} className="hidden" aria-hidden="true" />
          <button className="btn w-full justify-center" disabled={sibuk}><Send size={15} /> {sibuk ? 'MENGIRIM…' : 'KIRIM UCAPAN'}</button>
          <p role="status" className="text-center text-sm text-rose">{status}</p>
          {!online && <p className="text-center text-xs">Mode uji coba: ucapan hanya tersimpan di perangkat ini.</p>}
        </form>
      </Reveal>
      <ul className="mt-6 max-h-96 space-y-3 overflow-y-auto">
        {list.map((w) => (
          <li key={w.id} className="card fade-in !p-4">
            <div className="flex items-start justify-between gap-2"><b className="break-words font-serif text-lg">{w.nama}</b><span className="shrink-0 rounded-full bg-blush px-2 py-1 text-[11px] text-rose">{w.hadir ? 'Hadir' : 'Tidak hadir'}</span></div>
            <p className="mt-1 break-words text-sm font-light">{w.pesan}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
