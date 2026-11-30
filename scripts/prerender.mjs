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

// /opening is the launch-ceremony page: same app, served with a 200 at its own
// path, and kept out of search results.
mkdirSync(resolve('dist/opening'), { recursive: true })
writeFileSync(
  resolve('dist/opening/index.html'),
  html
    .replace('<!--app-html-->', '')
    .replace('<meta name="robots" content="index, follow, max-image-preview:large" />', '<meta name="robots" content="noindex, nofollow" />'),
)
rmSync(resolve('dist-ssr'), { recursive: true, force: true })
console.log('prerendered dist/index.html')
