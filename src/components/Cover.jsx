import { MailOpen } from 'lucide-react'
import { CFG } from '../config'
import { Branch } from './Sakura'

export default function Cover({ opening, onOpen }) {
  const tamu = new URLSearchParams(window.location.search).get('to')?.trim().slice(0, 60)
  return (
    <div className={`cover fixed inset-0 z-20 overflow-y-auto ${opening ? 'cover-out' : ''}`}>
      <div className="fixed inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${CFG.foto.cover})` }} />
      <div className="fixed inset-0 bg-linear-to-b from-[#4a2630]/45 via-[#4a2630]/25 to-[#3a1c26]/80" />
      <Branch className="-left-3 -top-2" />
      <Branch className="-right-3 -top-2 -scale-x-100" />
      <div className="relative flex min-h-full flex-col items-center justify-between px-6 py-14 text-center text-white">
        <p className="mt-10 text-xs tracking-[0.4em]">THE WEDDING OF</p>
        <div className="my-6">
          <h1 className="font-serif text-5xl leading-tight drop-shadow-lg sm:text-7xl">
            {CFG.cover.pria}<span className="my-1 block text-3xl italic text-[#f6d3d9]">&amp;</span>{CFG.cover.wanita}
          </h1>
          <p className="mt-5 text-sm tracking-[0.3em]">{CFG.tanggal}</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-sm font-light">Kepada Yth.<br />Bapak/Ibu/Saudara/i</p>
          {tamu && <p className="mt-2 max-w-72 break-words font-serif text-2xl">{tamu}</p>}
          <button onClick={onOpen} disabled={opening} className="btn mt-6"><MailOpen size={16} /> BUKA UNDANGAN</button>
        </div>
      </div>
    </div>
  )
}
