export interface PhotoEnv {
  PHOTO_INBOX?: R2Bucket
  IMAGES?: ImagesBinding
  TURNSTILE_SECRET?: string
  ASSETS?: Fetcher
}

const maxSize = 8 * 1024 * 1024
const reply = (status: number) => new Response(null, {status, headers: {'cache-control':'no-store'}})

export async function receivePhoto(request: Request, env: PhotoEnv, verify = fetch) {
  const { PHOTO_INBOX, IMAGES, TURNSTILE_SECRET, ASSETS } = env
  if (!PHOTO_INBOX || !IMAGES || !TURNSTILE_SECRET || !ASSETS) return reply(404)
  if (request.method !== 'POST') return reply(405)
  const url = new URL(request.url)
  if (request.headers.get('origin') !== url.origin) return reply(403)
  const size = Number(request.headers.get('content-length'))
  if (!size || size > maxSize + 16384) return reply(413)
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data;')) return reply(415)

  const form = await request.formData().catch(() => null)
  if (!form || form.get('permission') !== 'photo-v1') return reply(400)
  const file: unknown = form.get('photo')
  const slug = form.get('slug')
  const locale = form.get('locale')
  const token = form.get('cf-turnstile-response')
  if (typeof slug !== 'string' || !/^[\p{L}0-9_-]{1,160}$/u.test(slug) || (locale !== 'ro' && locale !== 'en')) return reply(400)
  if (!(file instanceof File) || !file.size || file.size > maxSize) return reply(413)
  if (!['image/jpeg','image/webp','image/png'].includes(file.type)) return reply(415)
  if (typeof token !== 'string' || !token || token.length > 2048) return reply(403)
  const validation = await verify('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body: new URLSearchParams({secret: TURNSTILE_SECRET, response: token}),
  })
  if (!validation.ok) return reply(503)
  const result = await validation.json<{success:boolean;hostname:string;action:string}>()
  if (!result.success || result.hostname !== url.hostname || result.action !== 'contribute') return reply(403)

  const index = await ASSETS.fetch(new Request(new URL('/media/' + locale + '.json',url)))
  if (!index.ok) return reply(503)
  const articles = await index.json<string[][]>()
  if (!articles.some(([id]) => id === slug)) return reply(400)

  let bytes: ArrayBuffer
  try {
    const info = await IMAGES.info(file.stream())
    if (!('width' in info) || info.format !== file.type || info.width * info.height > 32000000) return reply(415)
    const converted = await IMAGES.input(file.stream())
      .transform({ width: 2048, height: 2048, fit:'scale-down' })
      .output({ format:'image/webp', quality:85, anim:false })
    bytes = await converted.response().arrayBuffer()
    if (!bytes.byteLength || bytes.byteLength > maxSize) return reply(413)
  } catch { return reply(415) }

  // Never expose the inbox through a public read route or retain arbitrary client filenames.
  const id = crypto.randomUUID()
  await PHOTO_INBOX.put('pending/' + locale + '/' + slug + '/' + id + '.webp', bytes, {
    httpMetadata:{ contentType:'image/webp', cacheControl:'private, no-store' },
    customMetadata:{ permission:'photo-v1', received:new Date().toISOString() },
  })
  return Response.json({id}, { status:202, headers:{'cache-control':'no-store'} })
}
