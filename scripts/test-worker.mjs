import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const worker = require('../src/index.ts').default
const { receivePhoto } = require('../src/contributions.ts')
const { countClick } = require('../src/outbound.ts')

const origin='https://toplocuri.ro'
const slug='locuri-vizitat-rasnov'
const success=async()=>Response.json({success:true,hostname:'toplocuri.ro',action:'contribute'})
function upload({permission='photo-v1',host=origin,token='demo',id=slug,type='image/jpeg'}={}) {
  const form=new FormData()
  for(const [key,value] of Object.entries({permission,slug:id,locale:'ro','cf-turnstile-response':token})) form.set(key,value)
  form.set('photo', new File(['mock bytes'],'never-stored.jpeg',{type}))
  return new Request(origin+'/api/photos',{method:'POST',headers:{origin:host,'content-length':'1000'},body:form})
}

test('photo inbox refuses unconfigured uploads and requires permission, challenge and supported file',async()=>{
  const stored=[]
  const env={
    TURNSTILE_SECRET:'local-test',
    PHOTO_INBOX:{put:(...args)=>stored.push(args)},
    ASSETS:{fetch:async()=>Response.json([[slug]])},
    IMAGES:{
      info:async()=>({format:'image/jpeg',width:2000,height:1000}),
      input:()=>({transform:()=>({output:async()=>({response:()=>new Response('re-encoded')})})}),
    },
  }
  assert.equal((await receivePhoto(upload(),{},success)).status,404)
  for(const [params,status] of [[{permission:''},400],[{token:''},403],[{id:'other'},400],[{type:'image/svg+xml'},415],[{host:'https://example.com'},403]]) {
    assert.equal((await receivePhoto(upload(params),env,success)).status,status)
  }
  assert.equal((await receivePhoto(upload(),env,async()=>Response.json({success:true,hostname:'other',action:'contribute'}))).status,403)
  assert.equal(stored.length,0)
  const response=await receivePhoto(upload(),env,success)
  assert.equal(response.status,202)
  const {id}=await response.json()
  assert.equal(stored[0][0],'pending/ro/'+slug+'/'+id+'.webp')
  assert.equal(new TextDecoder().decode(stored[0][1]),'re-encoded')
  assert.equal(stored[0][2].customMetadata.permission,'photo-v1')
})

test('SQLite aggregates only known placements, records no personal identifiers',async()=>{
  const db=new DatabaseSync(':memory:')
  db.exec(readFileSync('migrations/0002_outbound_counts.sql','utf8'))
  const D1={prepare:sql=>({bind:(...args)=>({run:()=>db.prepare(sql).run(...args)})})}
  const assets={fetch:async()=>Response.json(['ro/'+slug+'/accommodation-1'])}
  for(const [placement,status] of [['accommodation-1',204],['accommodation-1',204],['accommodation-2',400]]) {
    const body=JSON.stringify({slug,locale:'ro',placement})
    const request=new Request(origin+'/api/outbound',{method:'POST',headers:{origin,'content-length':String(body.length)},body})
    assert.equal((await countClick(request,D1,assets)).status,status)
  }
  assert.equal(db.prepare('SELECT clicks FROM outbound_counts').get().clicks,2)
  db.close()
})

test('old paths redirect once and unrecognized routes return 404',async()=>{
  const ASSETS={fetch:async req=>new Response(null,{status:new URL(req.url).pathname==='/'+slug?200:404})}
  const response=await worker.fetch(new Request(origin+'/ro/'+slug+'?test=1'),{ASSETS})
  assert.equal(response.status,308)
  assert.equal(response.headers.get('Location'),origin+'/'+slug+'?test=1')
  for(const url of ['/ro/bad','/en/unknown','/api/photos']) assert.equal((await worker.fetch(new Request(origin+url),{ASSETS})).status,404)
})
