import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('out')
const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://toplocuri.ro'
const read = file => fs.readFileSync(path.join(root, file), 'utf8')
const files = new Set(fs.readdirSync(root, {recursive:true}).map(name => '/' + name.replaceAll('\\', '/')))
const pages = new Map()
const problems = new Map()
const stats = { articles:0, galleries:0, lodging:0, tickets:0 }
const postSource = path.resolve('content/posts')
function sourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes:true }).flatMap(entry => {
    const file=path.join(directory,entry.name)
    return entry.isDirectory()?sourceFiles(file):/\.mdx?$/i.test(entry.name)?[file]:[]
  })
}
for(const source of sourceFiles(postSource)) {
  const content=fs.readFileSync(source,'utf8')
  if(/\{%\s*include\s+locuri-de-vizitat\.html\s*%\}/i.test(content))
    issue('Retired include locuri-de-vizitat.html',path.relative(process.cwd(),source))
}
function issue(label, source) {
  const values = problems.get(label) || []
  values.push(source)
  problems.set(label,values)
}
const route = href => decodeURIComponent(new URL(href,site).pathname).replace(/\/$/,'') || '/'
const htmlName = url => url === '/' ? '/index.html' : url + '.html'
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>route(m[1]))
for(const url of urls) {
  if (pages.has(url)) issue('Duplicate sitemap URL', url)
  const file=htmlName(url)
  if (!files.has(file)) {issue('Missing page',url);continue}
  const html=read(file).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  pages.set(url,html)
  if(/\*\*|\]\((?:https?:|\/)|\[object Object\]|�/.test(html.replace(/<[^>]*>/g, ' '))) issue('Unrendered text',url)
  if(/\{%|\{\{|\}\}|\{:\s*[.#\w-]+|&lt;\/?(?:[a-z][\w-]*|!doctype)\b/i.test(html)) issue('Visible source residue',url)
  const lang = url === '/en' || url.startsWith('/en/') ? 'en' : 'ro'
  if (!html.includes('<html lang="' + lang + '"')) issue('Language',url)
  if(html.includes('{%') || html.includes('{{page.')) issue('Raw MDX',url)
  if(html.includes('data-click-type="accommodation"')) stats.lodging++
  if(html.includes('data-link-type="tickets"')) stats.tickets++
  if(html.includes('aria-haspopup="dialog"')) stats.galleries++
  if(html.includes('<article')) stats.articles++
  const link=html.match(/<link rel="canonical" href="([^"]+)"/)
  if(!link || route(link[1])!==url) issue('Canonical',url)
  if((html.match(/<h1\b/g)||[]).length!==1) issue('Heading',url)
  for(const [,target] of html.matchAll(/<link rel="alternate" hrefLang="[^"]+" href="([^"]+)"/gi)){
    if(!urls.includes(route(target)))issue('Unknown hreflang',url+' → '+target)
  }
  for(const [,href] of html.matchAll(/<a\b[^>]*?href="(\/[^"]*)"/g)){
    const target=route(href)
    if(!urls.includes(target) && !files.has(target) && !files.has(target+".html")) issue('Missing internal link',url+' → '+target)
  }
  for(const [,src] of html.matchAll(/<img\b[^>]*?src="(\/[^"]+)"/g)){
    if(!files.has(route(src))) issue('Missing image',url+' → '+src)
  }
}
// Translation pairs must lead back to the source even with different slugs.
for (const [url,html] of pages) {
  for (const [,language,href] of html.matchAll(/<link rel="alternate" hrefLang="(ro|en)" href="([^"]+)"/gi)) {
    const target = route(href)
    const targetLang = target === '/en' || target.startsWith('/en/') ? 'en' : 'ro'
    if (targetLang !== language) issue('Wrong hreflang locale', url + ' → ' + target)
    if (url === target || !pages.has(target)) continue
    const links = pages.get(target).matchAll(/<link rel="alternate" hrefLang="(?:ro|en)" href="([^"]+)"/gi)
    if (!Array.from(links).some(([,back]) => route(back) === url)) issue('Missing return hreflang', url + ' → ' + target)
  }
}
for(const locale of ['ro','en']) {
  for(const [slug] of JSON.parse(read('media/'+locale+'.json'))) {
    if(!pages.has((locale==='ro'?'/':'/en/')+slug))issue('Unpublished article',slug)
  }
}
for (const [label,values] of problems) console.error(label,values.length,values.slice(0,12))
console.log({pages:pages.size,...stats})
if(problems.size)process.exitCode=1
