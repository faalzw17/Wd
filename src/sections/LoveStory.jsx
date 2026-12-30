import { CFG } from '../config'
import Reveal, { Title } from '../components/Reveal'
import { Blossom } from '../components/Sakura'

export default function LoveStory() {
  return (
    <section id="cerita" className="section">
      <Title>OUR LOVE STORY</Title>
      <ol className="relative ml-3 border-l border-rose/50">
        {CFG.cerita.map((c, i) => (
          <li key={c.judul} className="relative mb-7 pl-7">
            <Blossom size={30} className="absolute -left-[15px] top-4" />
            <Reveal from="right" delay={i * 0.1}>
              <div className="card">
                <p className="text-xs tracking-widest text-rose">{c.sub}</p>
                <h3 className="my-1 font-serif text-xl">{c.judul}</h3>
                <p className="text-sm font-light leading-relaxed">{c.isi}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
