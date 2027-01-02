// Tabelele din articole: pe ecrane mari, tabel aerisit; pe telefon, cele cu 4+ coloane devin carduri
// (prima celulă = titlul cardului, restul = „etichetă: valoare”, cu eticheta din capul de tabel).

const textOf = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const attr = (value: string) => value.replace(/"/g, '&quot;')
const EMPTY = /^[–—-]?$/

export function enhanceTables(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (match, inner: string) => {
    const head = inner.match(/<thead>([\s\S]*?)<\/thead>/)
    if (!head) return match
    const labels = Array.from(head[1].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g), cell => textOf(cell[1]))
    const headHtml = head[0]
      .replace('<thead>', '<thead role="rowgroup">')
      .replace(/<tr>/g, '<tr role="row">')
      .replace(/<th(?=[ >])/g, '<th role="columnheader" scope="col"')
    const body = inner.slice(head.index! + head[0].length)
      .replace(/<tbody>/g, '<tbody role="rowgroup">')
      .replace(/<tr>([\s\S]*?)<\/tr>/g, (_row, cells: string) => {
        let index = -1
        const out = cells.replace(/<td([^>]*)>([\s\S]*?)<\/td>/g, (_cell, attributes: string, content: string) => {
          index++
          if (index === 0) return `<td role="rowheader"${attributes}>${content}</td>`
          const empty = EMPTY.test(textOf(content)) && !content.includes('<img') ? ' data-empty=""' : ''
          const label = labels[index] ? ` data-label="${attr(labels[index])}"` : ''
          // span-ul ține conținutul într-o singură coloană când rândul devine card
          return `<td role="cell"${attributes}${label}${empty}><span>${content}</span></td>`
        })
        return `<tr role="row">${out}</tr>`
      })
    const kind = labels.length >= 4 ? 'tl-table tl-table-wide' : 'tl-table'
    return `<div class="${kind}"><table role="table">${headHtml}${body}</table></div>`
  })
}
