const sharp = require('/opt/npm-tools/node_modules/sharp')
const flower = (x, y, s, o = .8) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}">${[0,72,144,216,288].map(r => `<path transform="rotate(${r})" fill="#eeb0bd" d="M0 0C-24-14-22-40-8-46L0-38 8-46C22-40 24-14 0 0Z"/>`).join('')}<circle r="8" fill="#b76e79"/></g>`
const img = (file, w, h, t, label = true) => sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#fbe7ea"/><stop offset="1" stop-color="#e3aab4"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/>${flower(w*.12,h*.1,w/300)}${flower(w*.9,h*.88,w/230)}${flower(w*.82,h*.18,w/600,.6)}${label ? `<text x="50%" y="50%" text-anchor="middle" font-family="serif" font-size="${w/14}" fill="#7d4652">${t}</text><text x="50%" y="${h/2+w/11}" text-anchor="middle" font-family="sans-serif" font-size="${w/30}" fill="#7d4652">tempat foto asli</text>` : ''}</svg>`))[file.endsWith('jpg') ? 'jpeg' : 'webp']().toFile('public/foto/' + file)
;(async () => {
  await img('cover.webp', 900, 1600, '', false)
  await img('robert.webp', 900, 1200, 'Robert')
  await img('kayla.webp', 900, 1200, 'Kayla')
  await img('og.jpg', 1200, 630, 'Robert &amp; Kayla')
  for (let i = 1; i <= 8; i++) await img(`galeri-${i}.webp`, 900, [1200, 650, 900, 1300, 1100, 600, 1200, 900][i-1], `Foto ${i}`)
})()
