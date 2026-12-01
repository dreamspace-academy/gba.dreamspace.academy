// After `vite build` and the SSR build, put the rendered page into dist/index.html
// so search engines and social previews get real content, not an empty <div>.
import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const dist = resolve('dist/index.html')
const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const html = readFileSync(dist, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('dist/index.html has no <!--app-html--> placeholder')
const page = html.replace('<!--app-html-->', render())
writeFileSync(dist, page)

// /opening was the launch-ceremony page (inaugurated 30 November 2026). It now
// sends visitors to the landing page; the ceremony code is in git history.
mkdirSync(resolve('dist/opening'), { recursive: true })
writeFileSync(
  resolve('dist/opening/index.html'),
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Green Business Awards 2027</title>
<meta name="robots" content="noindex"><link rel="canonical" href="https://gba.dreamspace.academy/">
<meta http-equiv="refresh" content="0; url=/"><script>location.replace('/')</script></head>
<body><a href="/">Continue to the Green Business Awards 2027</a></body></html>
`,
)
rmSync(resolve('dist-ssr'), { recursive: true, force: true })
console.log('prerendered dist/index.html')
