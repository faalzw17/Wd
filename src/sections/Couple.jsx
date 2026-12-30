import { CFG } from '../config'
import Reveal, { Title } from '../components/Reveal'
import { Blossom } from '../components/Sakura'

export default function Couple() {
  return (
    <section id="mempelai" className="section !max-w-3xl">
      <Title kecil="BRIDE & GROOM">Mempelai</Title>
      <div className="grid gap-12 md:grid-cols-2">
        {CFG.mempelai.map((m, i) => (
          <Reveal key={m.nama} from={i ? 'right' : 'left'} className="text-center">
            <p className="label mb-3">{m.peran}</p>
            <div className="relative mx-auto w-60">
              <div className="rounded-t-full rounded-b-3xl border border-rose/60 p-2">
                <img src={CFG.foto[m.foto]} alt={`Foto ${m.nama}`} loading="lazy" className="aspect-3/4 w-full rounded-t-full rounded-b-2xl object-cover object-top" />
              </div>
              <Blossom size={60} className="absolute -bottom-4 -left-4" />
              <Blossom size={38} className="absolute -right-2 top-14" delay={0.6} />
            </div>
            <h3 className="mt-6 font-serif text-3xl">{m.nama}</h3>
            <p className="font-serif text-xl italic text-rose">{m.panggilan}</p>
            <p className="mt-3 font-light">{m.anak}<br /><b className="font-medium">{m.ayah}</b><br />&amp;<br /><b className="font-medium">{m.ibu}</b></p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
