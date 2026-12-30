import { CFG } from '../config'
import Reveal from '../components/Reveal'
import { Blossom } from '../components/Sakura'

export default function Closing() {
  return (
    <footer className="section !pb-40 text-center">
      <Reveal from="fade">
        <p className="font-light leading-relaxed">Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.</p>
        <p className="mt-4 font-light leading-relaxed">Atas kehadiran dan doa restunya, kami mengucapkan terima kasih.</p>
        <p className="mt-6 font-serif text-xl italic">Wassalamu'alaikum Warahmatullahi Wabarakatuh.</p>
      </Reveal>
      <Reveal delay={0.3}>
        <p className="mt-10 text-sm">Dengan penuh kebahagiaan,</p>
        <p className="mt-3 font-serif text-4xl">{CFG.cover.pria} &amp; {CFG.cover.wanita}</p>
        <p className="label mt-3">{CFG.tanggal}</p>
      </Reveal>
      <Reveal from="scale" className="mt-8 flex items-end justify-center">
        <Blossom size={48} delay={0.4} /><Blossom size={90} /><Blossom size={48} delay={0.8} />
      </Reveal>
    </footer>
  )
}
