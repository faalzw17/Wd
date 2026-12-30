import { useEffect, useState } from 'react'
import { CFG } from '../config'
import Reveal from '../components/Reveal'
import { Blossom, Branch } from '../components/Sakura'

const TARGET = new Date(CFG.waktuAcara).getTime()

function Countdown() {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const s = Math.max(0, Math.floor((TARGET - now) / 1000))
  if (!s) return <p className="card mt-9 font-serif text-2xl">Alhamdulillah, hari bahagia telah tiba 🌸</p>
  const unit = [['Hari', Math.floor(s / 86400)], ['Jam', Math.floor(s / 3600) % 24], ['Menit', Math.floor(s / 60) % 60], ['Detik', s % 60]]
  return (
    <div className="mt-9 grid w-full max-w-sm grid-cols-4 gap-2" role="timer">
      {unit.map(([label, v], i) => (
        <Reveal key={label} from="scale" delay={i * 0.12}>
          <div className="card !px-1 !py-4"><b className="block font-serif text-3xl font-medium tabular-nums">{String(v).padStart(2, '0')}</b><span className="text-[11px] tracking-widest text-rose">{label}</span></div>
        </Reveal>
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="section flex min-h-svh flex-col items-center justify-center text-center">
      <Branch className="parallax -left-4 top-0" />
      <Branch className="parallax-slow -right-4 bottom-10 rotate-180" />
      <Reveal from="fade"><p className="label">THE WEDDING OF</p></Reveal>
      <Reveal from="scale" delay={0.2}>
        <h2 className="mt-4 font-serif text-5xl leading-tight sm:text-6xl">Leo Pat Robert<span className="block text-3xl italic text-rose">&amp;</span>Kayla</h2>
      </Reveal>
      <Reveal delay={0.4}><p className="mt-5 text-sm tracking-[0.25em]">MINGGU, {CFG.tanggal}</p></Reveal>
      <Blossom size={34} className="mt-4" />
      <Countdown />
    </section>
  )
}
