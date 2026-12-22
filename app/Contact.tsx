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

export function Signature(){return <div className="signature"><span>Akbar Pratama</span></div>}
