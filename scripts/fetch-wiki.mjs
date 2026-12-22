// Bakes Wikipedia summaries + images into src/data/wiki.json (run: node scripts/fetch-wiki.mjs)
import { writeFileSync, existsSync, readFileSync } from 'node:fs'
import { places } from '../src/data/places.js'
const out = existsSync('src/data/wiki.json') ? JSON.parse(readFileSync('src/data/wiki.json', 'utf8')) : {}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const H = { 'User-Agent': 'travel-tourism-site-build/1.0 (static build script)' }
for (const p of places) {
  if (out[p.wiki]?.img) continue
  for (let t = 0; t < 8; t++) {
    const r = await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(p.wiki), { headers: H })
    if (r.status === 429) { await sleep(3000 * (t + 1)); continue }
    if (!r.ok) { console.log('BAD', p.wiki, r.status); break }
    const j = await r.json()
    const th = j.thumbnail?.source
    out[p.wiki] = {
      img: th ? th.replace(/\/\d+px-/, '/1280px-') : j.originalimage?.source,
      thumb: th ? th.replace(/\/\d+px-/, '/500px-') : null,
      extract: j.extract, url: j.content_urls?.desktop?.page,
    }
    console.log('ok', p.wiki); break
  }
  writeFileSync('src/data/wiki.json', JSON.stringify(out, null, 1))
  await sleep(400)
}
console.log('missing:', places.filter((p) => !out[p.wiki]?.img).map((p) => p.wiki))
