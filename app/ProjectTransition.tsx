'use client'

import Link from 'next/link'
import {usePathname, useRouter} from 'next/navigation'
import {createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode} from 'react'

export const Travel = createContext<(href:string, name:string)=>void>(()=>{})

export function ProjectTransition({children}:{children:ReactNode}) {
  const router = useRouter()
  const path = usePathname()
  const [name, setName] = useState('')
  const [covering, setCovering] = useState(false)
  const position = useRef<number|null>(null)
  const timer = useRef<number | undefined>(undefined)

  const historyCoverUntil = useRef(0)
  useLayoutEffect(()=>{
    function onHistoryChange(){
      if(!path.startsWith('/projects/') || location.pathname !== '/' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return
      historyCoverUntil.current = performance.now()+820
      setName('Projects')
      setCovering(true)
    }
    window.addEventListener('popstate',onHistoryChange)
    return ()=>window.removeEventListener('popstate',onHistoryChange)
  },[path])

  useLayoutEffect(()=>{
    clearTimeout(timer.current)
    if(path === '/' && position.current !== null && (!location.hash || location.hash === '#projects')) {
      window.scrollTo(0, position.current)
    }
    if(path === '/') position.current = null
    const remaining = historyCoverUntil.current - performance.now()
    historyCoverUntil.current = 0
    if(remaining > 0) timer.current = window.setTimeout(()=>setCovering(false),remaining)
    else setCovering(false)
    return ()=>clearTimeout(timer.current)
  },[path])

  function travel(href:string, label:string) {
    if(covering) return
    if(path === '/') position.current = window.scrollY
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) {
      router.push(href)
      return
    }
    setName(label)
    setCovering(true)
    timer.current = window.setTimeout(()=>{
      router.push(href)
      timer.current = window.setTimeout(()=>setCovering(false),5000)
    },820)
  }

  return <Travel.Provider value={travel}>
    {children}
    {name && <div className={'project-wipe'+(covering?' covering':' leaving')} aria-hidden="true">
      <div><img src="/bird.png" alt=""/><small>Off to</small>{name}</div>
    </div>}
  </Travel.Provider>
}

export function ProjectLink({slug,title,className,children}:{
  slug?:string, title:string, className:string, children:ReactNode
}) {
  const travel = useContext(Travel)
  const start = useRef([0,0])
  const dragged = useRef(false)
  const href = '/projects/'+slug
  return <Link href={href} className={className} draggable={false} aria-label={'View '+title+' project'}
    onPointerDown={event=>{
      start.current=[event.clientX,event.clientY]
      dragged.current=false
    }}
    onPointerMove={event=>{
      if(event.buttons && Math.hypot(event.clientX-start.current[0],event.clientY-start.current[1])>8)
        dragged.current=true
    }}
    onClick={event=>{if(event.detail && dragged.current) event.preventDefault()}}
    onNavigate={event=>{event.preventDefault(); travel(href,title)}}>
    {children}
  </Link>
}
