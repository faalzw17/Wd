import { Music, Pause, Play } from 'lucide-react'

export default function MusicPlayer({ playing, missing, onToggle }) {
  return (
    <div className="fixed bottom-24 right-3 z-40 flex flex-col items-center gap-1">
      {playing && <span className="eq" aria-hidden="true"><i /><i /><i /></span>}
      <button onClick={onToggle} disabled={missing} className="relative grid h-12 w-12 place-items-center rounded-full border border-white bg-white/80 text-rose shadow-lg backdrop-blur disabled:opacity-50"
        aria-label={missing ? 'Musik belum tersedia' : playing ? 'Jeda musik' : 'Putar musik'} title={missing ? 'File musik belum ada' : undefined}>
        <span className={`absolute inset-1 grid place-items-center rounded-full border border-dashed border-rose/50 ${playing ? 'spin' : ''}`}><Music size={12} className="-translate-y-3" /></span>
        {playing ? <Pause size={17} /> : <Play size={17} />}
      </button>
    </div>
  )
}
