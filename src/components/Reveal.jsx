import { motion } from 'framer-motion'

const DARI = { fade: {}, up: { y: 40 }, left: { x: -40 }, right: { x: 40 }, scale: { scale: 0.88 } }

export default function Reveal({ from = 'up', delay = 0, className, children }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, ...DARI[from] }} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.9, delay, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

export function Title({ kecil, children }) {
  return (
    <Reveal className="mb-9 text-center">
      {kecil && <p className="label">{kecil}</p>}
      <h2 className="font-serif text-4xl text-ink">{children}</h2>
      <div className="mx-auto mt-3 h-px w-24 bg-linear-to-r from-transparent via-rose to-transparent" />
    </Reveal>
  )
}
