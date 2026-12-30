// Pengganti ringan lucide-react, hanya untuk folder siap-upload.
const icon = (d) => function Icon({ size = 24, className }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d={d} /></svg>
}
const heart = 'M12 20S3 14.5 3 8.8C3 5 8 3.2 12 7c4-3.8 9-2 9 1.8C21 14.5 12 20 12 20Z'
export const Heart = icon(heart)
export const Home = icon('M3 11 12 3l9 8M5 10v11h14V10')
export const Users = icon('M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M19 15a6 6 0 0 1 3 6')
export const CalendarHeart = icon('M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M12 18l-3-2.5c-1-2 1.5-3 3-1.5 1.5-1.500 4-.5 3 1.5Z')
export const Images = icon('M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M16 8h.01')
export const MessageCircleHeart = icon('M21 12a9 9 0 0 1-13 8l-5 1 1-5a9 9 0 1 1 17-4ZM12 16l-4-4c-1-2 2-4 4-2 2-2 5 0 4 2Z')
export const MailOpen = icon('M3 9l9-6 9 6v12H3zM3 9l9 7 9-7')
export const Music = icon('M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z')
export const Play = icon('M7 4l13 8-13 8Z')
export const Pause = icon('M8 5v14M16 5v14')
export const Clock = icon('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 3')
export const MapPin = icon('M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z')
export const Send = icon('M22 2 11 13M22 2l-7 20-4-9-9-4Z')
export const X = icon('M5 5l14 14M19 5 5 19')
export const ChevronLeft = icon('M15 5l-7 7 7 7')
export const ChevronRight = icon('M9 5l7 7-7 7')
