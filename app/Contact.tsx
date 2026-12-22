'use client'
import {useRef} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'

gsap.registerPlugin(ScrollTrigger,useGSAP)

export function Letter(){
  const ref=useRef<HTMLDivElement>(null)
  useGSAP(()=>{
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.timeline({defaults:{ease:'none'},scrollTrigger:{
        trigger:ref.current,start:'top 96%',end:'clamp(top 17%)',scrub:.55
      }})
        .fromTo('.paper-letter',{scale:.55,rotation:-4},{scale:1,rotation:-1,duration:.64},0)
        .fromTo('.fold-top',{rotationX:-179},{rotationX:0,duration:.4},0)
        .fromTo('.fold-bottom',{rotationX:179},{rotationX:0,duration:.42},.12)
        .fromTo('.paper-letter',{'--fold-shadow':1},{'--fold-shadow':0,duration:.32},.52)
        .fromTo('.paper-letter [data-ink]',{opacity:0,y:9},{opacity:1,y:0,duration:.2,stagger:.12},.41)
    })
    const resize=new ResizeObserver(()=>ScrollTrigger.refresh())
    resize.observe(document.querySelector('main')!)
    return ()=>{resize.disconnect();media.revert()}
  },{scope:ref})
  return <div className="mail" ref={ref}>
    <div className="paper-letter">
      <div className="fold-top"><span data-ink="">Hey there,</span></div>
      <div className="fold-center">
        <p data-ink="">I’m looking for an internship or a junior developer role.</p>
        <p data-ink="">If you think I’d be a good fit for your team, I’d love to hear from you.</p>
      </div>
      <div className="fold-bottom"><span data-ink="">— Akbar</span></div>
    </div>
  </div>
}

export function Signature() {
  const ref = useRef<SVGSVGElement>(null)
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const strokes = ref.current!.querySelectorAll('path')
      const writing = gsap.timeline({
        scrollTrigger: {trigger: ref.current, start: 'top 96%', once: true},
      })
      strokes.forEach(stroke => {
        const duration = stroke.getTotalLength() / 540
        writing.fromTo(stroke, {strokeDashoffset: 1}, {
          strokeDashoffset: 0, duration, ease: 'power1.inOut',
        })
      })
    })
    return () => media.revert()
  }, {scope: ref})
  return <svg ref={ref} className="footer-autograph" viewBox="0 0 380 108"
    role="img" aria-label="Akbar Pratama" fill="none" stroke="currentColor"
    strokeWidth="2.45" strokeLinecap="round" strokeLinejoin="round">
    <path pathLength="1" d="M5 75 C18 83 70 3 76 11 C80 17 45 70 48 84 Q50 89 66 69"/>
    <path pathLength="1" strokeWidth="1.65" d="M9 66 C10 57 58 51 94 46"/>
    <path pathLength="1" d="M62 73 C72 53 107 7 98 25 Q89 45 65 70 C86 43 99 49 79 59 Q69 62 85 68 C99 73 129 14 118 22 C106 32 85 80 98 68 Q124 45 104 55 C97 62 113 55 121 51 C113 45 99 80 121 56 L126 49 Q111 77 135 50 L130 62 Q147 42 148 50 Q150 54 160 49"/>
    <path pathLength="1" d="M150 82 C158 65 185 24 195 17 Q182 39 153 79"/>
    <path pathLength="1" strokeWidth="2.1" d="M156 43 C135 38 209 -5 223 17 C235 35 174 59 167 52 C164 48 187 44 202 42"/>
    <path pathLength="1" d="M187 64 L199 44 L192 59 Q209 38 212 45 Q213 48 221 44 C214 40 200 69 217 56 L227 43 Q207 81 256 21 Q224 72 244 56 C251 50 261 36 263 43 C259 35 235 73 259 52 L269 40 Q253 69 281 40 L271 57 Q301 24 287 48 L283 55 Q311 26 301 47 C289 68 323 32 326 40 C320 33 300 70 325 46 L332 37 C308 74 365 31 375 35"/>
    <path pathLength="1" strokeWidth="1.6" d="M216 38 Q238 33 277 32"/>
    <path pathLength="1" strokeWidth="1.8" d="M38 95 C100 74 349 51 355 65 C357 71 216 80 178 83 Q156 86 245 87"/>
  </svg>
}
