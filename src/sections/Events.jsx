import { CalendarHeart, Clock, MapPin } from 'lucide-react'
import { CFG } from '../config'
import Reveal, { Title } from '../components/Reveal'
import { Blossom } from '../components/Sakura'

export default function Events() {
  const { lokasi } = CFG
  return (
    <section id="acara" className="section !max-w-3xl">
      <Title kecil="SAVE THE DATE">Detail Acara</Title>
      <div className="grid gap-6 md:grid-cols-2">
        {CFG.acara.map((a, i) => (
          <Reveal key={a.judul} from="scale" delay={i * 0.2}>
            <article className="card relative flex h-full flex-col items-center gap-3 overflow-hidden text-center">
              <Blossom size={80} className="absolute -right-6 -top-6 opacity-70" />
              <h3 className="mt-3 font-serif text-2xl text-rose">{a.judul}</h3>
              <p className="flex items-center gap-2"><CalendarHeart size={16} /> MINGGU, {CFG.tanggal}</p>
              <p className="flex items-center gap-2"><Clock size={16} /> {a.jam}</p>
              <p className="mt-2 font-medium">{lokasi.nama}</p>
              <p className="grow text-sm font-light leading-relaxed">{lokasi.alamat}</p>
              <a href={lokasi.maps} target="_blank" rel="noopener noreferrer" className="btn mt-2"><MapPin size={15} /> LIHAT LOKASI</a>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
