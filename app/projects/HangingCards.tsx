'use client'
import {useEffect, useRef, type ReactNode} from 'react'
import {wireSpring} from '../Motion'

export default function HangingCards({children}:{children:ReactNode}) {
  const list = useRef<HTMLUListElement>(null)
  useEffect(()=>{
    const cleanups = Array.from(list.current!.querySelectorAll<HTMLElement>('.hanging'),wireSpring)
    return ()=>cleanups.forEach(clean=>clean())
  },[])
  return <ul ref={list} className="gallery-cards">{children}</ul>
}
