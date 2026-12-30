import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { CFG } from '../config'
import Reveal, { Title } from '../components/Reveal'

export default function Gallery() {
  const [idx, setIdx] = useState(null)
  const x0 = useRef(0)
  const n = CFG.galeri.length
  const geser = (d) => setIdx((i) => (i + d + n) % n)
  const buka = idx !== null

  useEffect(() => {
    if (!buka) return
    const key = (e) => { if (e.key === 'Escape') setIdx(null); if (e.key === 'ArrowRight') geser(1); if (e.key === 'ArrowLeft') geser(-1) }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [buka])

  return (
    <section id="galeri" className="section !max-w-4xl">
      <Title kecil="MOMEN KAMI">Galeri</Title>
      <div className="columns-2 gap-3 md:columns-3">
        {CFG.galeri.map((src, i) => (
          <Reveal key={src} from="fade" delay={(i % 3) * 0.15} className="mb-3 break-inside-avoid">
            <button onClick={() => setIdx(i)} className="group block w-full overflow-hidden rounded-2xl bg-white/60" aria-label={`Perbesar foto ${i + 1}`}>
              <img src={src} alt={`Galeri ${i + 1}`} loading="lazy" className="w-full transition duration-700 group-hover:scale-110" />
            </button>
          </Reveal>
        ))}
      </div>
      {buka && (
        <div role="dialog" aria-modal="true" aria-label="Foto galeri" className="fade-in fixed inset-0 z-50 flex items-center justify-center bg-[#2c141c]/95 p-4"
          onClick={() => setIdx(null)} onTouchStart={(e) => { x0.current = e.touches[0].clientX }}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - x0.current; if (Math.abs(d) > 50) geser(d < 0 ? 1 : -1) }}>
          <img key={idx} src={CFG.galeri[idx]} alt={`Galeri ${idx + 1}`} className="fade-in max-h-[82svh] max-w-full rounded-xl object-contain" onClick={(e) => e.stopPropagation()} />
          <button className="lb right-3 top-3" onClick={() => setIdx(null)} aria-label="Tutup"><X /></button>
          <button className="lb bottom-6 left-6" onClick={(e) => { e.stopPropagation(); geser(-1) }} aria-label="Sebelumnya"><ChevronLeft /></button>
          <button className="lb bottom-6 right-6" onClick={(e) => { e.stopPropagation(); geser(1) }} aria-label="Berikutnya"><ChevronRight /></button>
        </div>
      )}
    </section>
  )
}
