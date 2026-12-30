// Pengganti ringan framer-motion, hanya untuk folder siap-upload.
import { createElement, useEffect, useRef, useState } from 'react'
const css = ({ opacity = 1, x = 0, y = 0, scale = 1 } = {}) => ({ opacity, transform: `translate(${x}px,${y}px) scale(${scale})` })
function Div({ initial, whileInView, viewport, transition = {}, style, ...p }) {
  const ref = useRef(null)
  const [on, set] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { set(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  const d = transition.duration ?? 0.8, w = transition.delay ?? 0
  return createElement('div', { ...p, ref, style: { ...style, ...css(on ? whileInView : initial), transition: `opacity ${d}s ease-out ${w}s, transform ${d}s ease-out ${w}s` } })
}
export const motion = { div: Div }
