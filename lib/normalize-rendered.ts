import type { Element, Root } from 'hast'

const attributePattern = /([.#]?[\w-]+)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s}]+)))?/g

/** Applies common Kramdown link attributes that otherwise survive as visible text. */
export function normalizeRenderedArtifacts(root: Root) {
  function visit(parent: Root | Element) {
    if (!('children' in parent) || !Array.isArray(parent.children)) return

    for (const child of parent.children) {
      if (child.type === 'element') visit(child)
    }

    for (let index = 1; index < parent.children.length; index++) {
      const previous = parent.children[index - 1]
      const current = parent.children[index]
      if (previous.type !== 'element' || previous.tagName !== 'a' || current.type !== 'text') continue

      const match = current.value.match(/^(\s*)\{:\s*([^{}]+?)\s*\}/)
      if (!match) continue

      const properties = { ...previous.properties }
      let valid = true
      let consumed = ''
      for (const attribute of match[2].matchAll(attributePattern)) {
        const [raw, name, doubleQuoted, singleQuoted, bare] = attribute
        consumed += raw
        const value = doubleQuoted ?? singleQuoted ?? bare ?? ''
        if (name.startsWith('.')) {
          const classes = Array.isArray(properties.className) ? properties.className : []
          properties.className = [...classes, name.slice(1)]
        } else if (name.startsWith('#')) {
          properties.id = name.slice(1)
        } else if (['target', 'rel', 'title'].includes(name)) {
          properties[name] = value
        } else {
          valid = false
          break
        }
      }

      if (!valid || consumed.replace(/\s/g, '') !== match[2].replace(/\s/g, '')) continue
      if (properties.target === '_blank' && !properties.rel) properties.rel = ['noopener']
      previous.properties = properties
      current.value = match[1] + current.value.slice(match[0].length)
      if (!current.value) parent.children.splice(index--, 1)
    }
  }

  visit(root)
}
