'use client'

import Script from 'next/script'
import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Camera } from 'lucide-react'
import type { Locale } from '@/lib/translations'

type Challenge = {
  render:(node:HTMLElement,options:{sitekey:string;action:string;language:string;size:string})=>string
  reset:(id:string)=>void
  remove:(id:string)=>void
}
const challenge = () => (window as Window & { turnstile?: Challenge }).turnstile

export default function PhotoContribution({slug, locale, sitekey}:{slug:string;locale:Locale;sitekey:string}) {
  const ro=locale==='ro'
  const container=useRef<HTMLDivElement>(null)
  const [open, setOpen]=useState(false)
  const [ready, setReady]=useState(false)
  const [pending, setPending]=useState(false)
  const [message, setMessage]=useState('')
  const [receipt, setReceipt]=useState('')
  const widget=useRef<string>()
  useEffect(()=>{
    if (!ready || !open || !container.current || receipt) return
    const api=challenge()
    if (!api) return
    const id=api.render(container.current,{sitekey,action:'contribute',language:locale,size:'flexible'})
    widget.current=id
    return ()=>{api.remove(id);widget.current=undefined}
  },[ready,open,sitekey,locale,receipt])

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form=new FormData(e.currentTarget)
    const photo=form.get('photo')
    if (!(photo instanceof File) || photo.size>8388608 || !photo.size) {
      setMessage(ro?'Alege o fotografie de cel mult 8 MB.':'Choose an image up to 8 MB.');return
    }
    if (!form.get('cf-turnstile-response')) {
      setMessage(ro?'Așteaptă finalizarea verificării.':'Please complete the check.');return
    }
    setPending(true)
    setMessage('')
    try {
      const result=await fetch('/api/photos',{method:'POST',body:form})
      if(result.status!==202) throw new Error()
      setReceipt((await result.json()).id)
    } catch {
      if(widget.current) challenge()?.reset(widget.current)
      setMessage(ro?'Fotografia nu a fost trimisă. Verifică formatul și încearcă din nou.':'Upload failed. Check the image format and try again.')
    } finally {setPending(false)}
  }
  return <details className="my-8 rounded-2xl border p-5" onToggle={e=>setOpen(e.currentTarget.open)}>
    <summary className="cursor-pointer font-semibold"><Camera className="mr-2 inline" size={20}/>{ro?'Ai fost aici? Adaugă o fotografie':'Visited this place? Share a photo'}</summary>
    {open && (receipt ? <p role="status" className="mt-4 break-words">{ro?'Fotografia a fost trimisă pentru moderare. Păstrează codul pentru solicitări ulterioare.':'Photo sent for review. Keep this reference for later requests.'} {receipt}</p> :
      <form className="mt-4 space-y-4 text-sm leading-6" onSubmit={submit}>
        <input type="hidden" name="slug" value={slug}/><input type="hidden" name="locale" value={locale}/>
        <label className="block">{ro?'Fotografie proprie, fără persoane identificabile.':'Your own photograph, with no identifiable people.'} JPEG, PNG, WebP · 8 MB
          <input required className="block max-w-full py-3" type="file" name="photo" accept="image/jpeg,image/png,image/webp"/>
        </label>
        <label className="flex items-start gap-3"><input className="mt-1" type="checkbox" name="permission" required value="photo-v1"/>
          {ro?'Am făcut fotografia și permit TopLocuri să o redimensioneze și să o publice gratuit pe acest site comercial, fără numele meu. Îmi păstrez drepturile asupra ei.':'I took the photo and allow TopLocuri to resize and publish it on this commercial website without payment or my name. I retain my rights.'}
        </label>
        <p>{ro?'Verificăm fiecare contribuție înainte de publicare. ':'All photos are reviewed before publication. '}
          <Link className="underline" href={ro?'/privacy':'/en/privacy'}>{ro?'Confidențialitate':'Privacy'}</Link>
        </p>
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={()=>setReady(true)} onError={()=>setMessage(ro?'Verificarea nu este disponibilă.':'Verification unavailable.')}/>
        <div ref={container}/>
        <button className="btn-primary" disabled={pending || !ready}>{ro?'Trimite pentru verificare':'Send for review'}</button>
        {message && <p role="alert">{message}</p>}
      </form>)}
  </details>
}
