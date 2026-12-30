import { useEffect, useState } from 'react'
import { CalendarHeart, Heart, Home, Images, MessageCircleHeart, Users } from 'lucide-react'

const MENU = [
  ['home', 'Home', Home], ['mempelai', 'Mempelai', Users], ['acara', 'Acara', CalendarHeart],
  ['cerita', 'Love Story', Heart], ['galeri', 'Galeri', Images], ['ucapan', 'Ucapan', MessageCircleHeart],
]

export default function Nav() {
  const [aktif, setAktif] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAktif(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    MENU.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <nav className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-3">
      <ul className="flex w-full max-w-md justify-between rounded-full border border-white bg-white/75 p-1.5 shadow-lg backdrop-blur-md">
        {MENU.map(([id, label, Icon]) => (
          <li key={id} className="flex-1">
            <button onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })} aria-current={aktif === id}
              className={`flex w-full flex-col items-center gap-0.5 rounded-full py-1.5 text-[9px] ${aktif === id ? 'bg-rose text-white' : 'text-ink'}`}>
              <Icon size={17} />{label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
