import { useEffect, useRef, useState } from 'react'
import { CFG } from './config'
import Cover from './components/Cover'
import MusicPlayer from './components/MusicPlayer'
import Nav from './components/Nav'
import { Petals } from './components/Sakura'
import Hero from './sections/Hero'
import Verse from './sections/Verse'
import Couple from './sections/Couple'
import Events from './sections/Events'
import LoveStory from './sections/LoveStory'
import Gallery from './sections/Gallery'
import Wishes from './sections/Wishes'
import Closing from './sections/Closing'

export default function App() {
  const audio = useRef(null)
  const [stage, setStage] = useState('cover') // cover -> opening -> open
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)

  const play = () => audio.current.play().catch(() => {})
  const open = () => {
    play() // harus dipanggil langsung dari klik (aturan iPhone/Android)
    window.scrollTo(0, 0)
    setStage('opening')
    setTimeout(() => setStage('open'), 1300)
  }

  useEffect(() => { document.body.style.overflow = stage === 'cover' ? 'hidden' : '' }, [stage])

  // Parallax ringan
  useEffect(() => {
    let raf = 0
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; document.querySelectorAll('.section').forEach((s) => s.style.setProperty('--p', `${s.getBoundingClientRect().top}px`)) }) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Jeda musik saat tamu pindah aplikasi
  useEffect(() => {
    let lanjut = false
    const vis = () => {
      const a = audio.current
      if (document.hidden) { lanjut = !a.paused; a.pause() } else if (lanjut) a.play().catch(() => {})
    }
    document.addEventListener('visibilitychange', vis)
    return () => document.removeEventListener('visibilitychange', vis)
  }, [])

  return (
    <>
      <audio ref={audio} src={CFG.musik} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setMissing(true)} />
      <Petals />
      {stage !== 'open' && <Cover opening={stage === 'opening'} onOpen={open} />}
      {stage !== 'cover' && (
        <>
          <main className="overflow-x-clip">
            <Hero /><Verse /><Couple /><Events /><LoveStory /><Gallery /><Wishes /><Closing />
          </main>
          <Nav />
          <MusicPlayer playing={playing} missing={missing} onToggle={() => (playing ? audio.current.pause() : play())} />
        </>
      )}
    </>
  )
}
