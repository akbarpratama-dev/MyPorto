'use client'

import {useIndonesian} from './LanguageProvider'
import Link from 'next/link'
import {usePathname, useRouter} from 'next/navigation'
import {createContext, useContext, useLayoutEffect, useRef, useState, type ReactNode} from 'react'

export const Travel = createContext<(href:string, name:string)=>void>(()=>{})

export function ProjectTransition({children}:{children:ReactNode}) {
  const id = useIndonesian()
  const router = useRouter()
  const path = usePathname()
  const [name, setName] = useState('')
  const [covering, setCovering] = useState(false)
  const positions = useRef<Record<string,number>>({})
  const timer = useRef<number | undefined>(undefined)

  const historyCoverUntil = useRef(0)
  useLayoutEffect(()=>{
    function onHistoryChange(){
      if(!path.startsWith('/projects') || location.pathname !== '/' ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return
      historyCoverUntil.current = performance.now()+820
      setName(id ? (path === '/projects' ? 'Beranda' : 'Proyek') : path === '/projects' ? 'Home' : 'Projects')
      setCovering(true)
    }
    window.addEventListener('popstate',onHistoryChange)
    return ()=>window.removeEventListener('popstate',onHistoryChange)
  },[path,id])

  useLayoutEffect(()=>{
    clearTimeout(timer.current)
    const position = positions.current[path]
    if(position !== undefined && (path !== '/' || !location.hash || location.hash === '#projects')) {
      window.scrollTo(0, position)
    }
    delete positions.current[path]
    const remaining = historyCoverUntil.current - performance.now()
    historyCoverUntil.current = 0
    if(remaining > 0) timer.current = window.setTimeout(()=>setCovering(false),remaining)
    else setCovering(false)
    return ()=>clearTimeout(timer.current)
  },[path])

  function travel(href:string, label:string) {
    if(covering) return
    // Only the two project lists return to where they were left
    if(path === '/' || path === '/projects') positions.current[path] = window.scrollY
    if(href === '/projects') delete positions.current[href]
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
      <div><img src="/bird.png" alt=""/><small>{id?'Menuju':'Off to'}</small>{name}</div>
    </div>}
  </Travel.Provider>
}

export function ProjectLink({slug,title,className,children,href='/projects/'+slug,label}:{
  slug?:string, href?:string, label?:string, title:string, className:string, children:ReactNode
}) {
  const id = useIndonesian()
  const travel = useContext(Travel)
  const start = useRef([0,0])
  const dragged = useRef(false)
  return <Link href={href} className={className} draggable={false} aria-label={label ?? (id?'Lihat proyek '+title:'View '+title+' project')}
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
