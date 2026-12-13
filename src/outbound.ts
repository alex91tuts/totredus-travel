export async function countClick(request:Request, db:D1Database, assets?:Fetcher) {
  const url = new URL(request.url)
  if (request.method !== 'POST') return new Response(null,{status:405})
  if (!assets || request.headers.get('origin') !== url.origin) return new Response(null,{status:403})
  const bytes=Number(request.headers.get('content-length'))
  if (!bytes || bytes > 600) return new Response(null,{status:413})
  const event=await request.json<{locale:string;slug:string;placement:string}>().catch(()=>null)
  if (!event || !['ro','en'].includes(event.locale) || !/^(?:tickets|accommodation)-[1-9]\d?$/.test(event.placement)) {
    return new Response(null,{status:400})
  }
  const {locale,slug,placement}=event
  const allowed=await assets.fetch(new Request(new URL('/media/outbound.json',url)))
  if (!allowed.ok || !(await allowed.json<string[]>()).includes([locale,slug,placement].join('/'))) {
    return new Response(null,{status:400})
  }
  await db.prepare(`INSERT INTO outbound_counts (day, locale, slug, placement, clicks)
    VALUES (date('now'), ?, ?, ?, 1)
    ON CONFLICT(day, locale, slug, placement) DO UPDATE SET clicks = clicks + 1`)
    .bind(locale,slug,placement).run()
  return new Response(null,{status:204})
}
