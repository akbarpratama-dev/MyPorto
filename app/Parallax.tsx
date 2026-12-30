'use client'
import {useEffect} from 'react'
import {usePathname} from 'next/navigation'
import './parallax.css'

// Home page project videos already have their own version in Projects.tsx.
const frames = '.album .portrait, .journey-print .journal-image:not(.deck), .gallery .print-window, .case-window, .case-study figure'

/** Sets --drift on every photo frame: -1 as it enters at the bottom, 1 as it leaves at the top. */
export default function Parallax(){
  const path = usePathname()
  useEffect(()=>{
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const drifts = new WeakMap<Element,number>()
    let request = 0
    function draw(){
      request = 0
      if(reduced.matches) return
      let moving = false
      // Read every position before writing, so the browser lays out only once.
      const visible = Array.from(document.querySelectorAll<HTMLElement>(frames),frame=>({frame,box:frame.getBoundingClientRect()}))
        .filter(({box})=>box.bottom>-200 && box.top<innerHeight+200)
      for(const {frame,box} of visible){
        const target = Math.max(-1,Math.min(1,(innerHeight-box.top*2-box.height)/(innerHeight+box.height)))
        const from = drifts.get(frame) ?? target
        const settled = Math.abs(target-from)<.002
        const drift = settled ? target : from+(target-from)*.16
        moving ||= !settled
        drifts.set(frame,drift)
        frame.style.setProperty('--drift',drift.toFixed(4))
      }
      if(moving) queue()
    }
    function queue(){request ||= requestAnimationFrame(draw)}
    queue()
    window.addEventListener('scroll',queue,{passive:true})
    window.addEventListener('resize',queue)
    reduced.addEventListener('change',queue)
    return ()=>{
      cancelAnimationFrame(request)
      window.removeEventListener('scroll',queue)
      window.removeEventListener('resize',queue)
      reduced.removeEventListener('change',queue)
    }
  },[path])
  return null
}
