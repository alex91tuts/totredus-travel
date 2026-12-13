import fs from 'node:fs'
import path from 'node:path'

// The App Router shares one root layout. Mark English HTML before serving it to crawlers.
for (const file of ['en.html', ...fs.readdirSync('out/en',{recursive:true})
  .filter(name=>name.endsWith('.html')).map(name=>path.join('en',name))]) {
  const target=path.join('out',file)
  const html=fs.readFileSync(target,'utf8').replace('<html lang="ro"', '<html lang="en"')
  fs.writeFileSync(target,html)
}

const placements = []
for (const locale of ['ro','en']) {
  for (const [slug] of JSON.parse(fs.readFileSync('out/media/' + locale + '.json', 'utf8'))) {
    const html = fs.readFileSync(path.join('out', locale === 'en' ? 'en' : '', slug + '.html'), 'utf8')
    const counts = { accommodation:0, tickets:0 }
    for (const [,type] of html.matchAll(/<a\b[^>]*?data-(?:click|link)-type="(accommodation|tickets)"/g)) {
      placements.push([locale,slug,type+'-'+(++counts[type])].join('/'))
    }
  }
}
fs.writeFileSync('out/media/outbound.json', JSON.stringify(placements))
