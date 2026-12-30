// Membangun siap-upload/ tanpa Vite (memakai pengganti ringan untuk motion & ikon).
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
const M = '/opt/npm-tools/node_modules'
const require = createRequire(M + '/x.js')
rmSync('siap-upload', { recursive: true, force: true })
mkdirSync('siap-upload', { recursive: true })
cpSync('public', 'siap-upload', { recursive: true })
writeFileSync('/tmp/entry.css', '')
execFileSync(M + '/esbuild/bin/esbuild', ['src/main.jsx', '--bundle', '--minify', '--jsx=automatic', '--loader:.css=empty',
  '--define:process.env.NODE_ENV="production"', '--alias:framer-motion=./preview-shim/motion.jsx', '--alias:lucide-react=./preview-shim/icons.jsx', '--outfile=siap-upload/app.js'],
  { stdio: 'inherit', env: { ...process.env, NODE_PATH: M } })
const { compile } = require('tailwindcss')
const tw = await compile(readFileSync('src/index.css', 'utf8'), { base: '.', loadStylesheet: async () => {
  const p = path.join(M, 'tailwindcss/index.css'); return { path: p, base: path.dirname(p), content: readFileSync(p, 'utf8') } } })
const src = readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.jsx')).map((f) => readFileSync('src/' + f, 'utf8')).join(' ')
writeFileSync('siap-upload/app.css', tw.build(src.split(/[\s"'`{}]+/)))
writeFileSync('siap-upload/index.html', readFileSync('index.html', 'utf8')
  .replace('</head>', '  <link rel="stylesheet" href="./app.css" />\n</head>')
  .replace('<script type="module" src="/src/main.jsx"></script>', '<script defer src="./app.js"></script>'))
