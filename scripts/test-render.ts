import assert from 'node:assert/strict'
import { remark } from 'remark'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import { normalizeRenderedArtifacts } from '../lib/normalize-rendered'
import fs from 'node:fs'
import path from 'node:path'
import { getAllPosts, getPostBySlug } from '../lib/posts'

const root = path.resolve('content/posts')
const legacyInclude = /\{%\s*include\s+locuri-de-vizitat\.html\s*%\}/i
const renderedResidue = /\{%|\{\{|\}\}|\{:\s*[.#\w-]+|&lt;\/?(?:[a-z][\w-]*|!doctype)\b/i
const errors: string[] = []
let articleCount = 0
let attributeLinks = 0

function walk(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const fullPath = path.join(directory, entry.name)
    return entry.isDirectory() ? walk(fullPath) : /\.mdx?$/i.test(entry.name) ? [fullPath] : []
  })
}

for (const file of walk(root)) {
  const source = fs.readFileSync(file, 'utf8')
  // Legacy attraction FAQs sometimes ended mid-word before the closing HTML.
  const finalLine = source.split(/\r?\n/).map(line => line.trim())
    .filter(line => line && !/^[<{!-]/.test(line)).at(-1)
  if (source.includes('class="faq"') && finalLine && (/^#{1,6}\s/.test(finalLine) || /\p{L}$/u.test(finalLine))) {
    errors.push(path.relative(process.cwd(), file) + ': check unfinished FAQ ending: ' + finalLine.slice(-50))
  }
  if (legacyInclude.test(source)) errors.push(`${path.relative(process.cwd(), file)}: retired include locuri-de-vizitat.html`)
}

async function main() {
  const sample = await remark()
    .use(remarkRehype)
    .use(() => normalizeRenderedArtifacts)
    .use(rehypeStringify)
    .process('[Dino Parc](https://dinoparc.ro/){:target="\\_blank"} este deschis.')
  assert.match(String(sample), /<a href="https:\/\/dinoparc\.ro\/" target="_blank"[^>]*>Dino Parc<\/a> este deschis\./)

  for (const locale of ['ro', 'en'] as const) {
    for (const post of getAllPosts(locale)) {
      articleCount++
      const rendered = await getPostBySlug(post.frontmatter.slug, locale)
      if (!rendered) {
        errors.push(`${locale}/${post.frontmatter.slug}: renderer returned no article`)
        continue
      }
      const bad = rendered.htmlContent.match(renderedResidue)
        ?? rendered.htmlContent.replace(/<[^>]*>/g, ' ').match(/\*\*|\]\((?:https?:|\/)|\[object Object\]|�/)
      if (bad) errors.push(`${locale}/${post.frontmatter.slug}: visible source residue ${JSON.stringify(bad[0])}`)
      attributeLinks += (rendered.htmlContent.match(/<a\b[^>]*\btarget="_blank"/gi) || []).length
    }
  }

  console.log(`Rendered ${articleCount} RO/EN articles; ${attributeLinks} links carry target=_blank.`)
  if (errors.length) {
    console.error(`Found ${errors.length} render/source issue(s):`)
    for (const error of errors) console.error(`- ${error}`)
    process.exitCode = 1
  } else {
    console.log('No retired includes or visible Markdown/Jekyll/HTML residue found.')
  }
}

void main()
