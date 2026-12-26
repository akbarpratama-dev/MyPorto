'use client'
import {useLayoutEffect} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CaseMotion(){
  useLayoutEffect(()=>{
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      const video = document.querySelector<HTMLVideoElement>('.case-film video')
      const observer = new IntersectionObserver(([entry])=>{
        if(!video) return
        if(entry.isIntersecting) void video.play().catch(()=>{})
        else video.pause()
      })
      if(video) observer.observe(video)

      const reveal = (trigger:Element|string)=>({
        trigger, start:'clamp(top 93%)', once:true,
      })
      // Start the entrance on mount and keep the opening copy readable during it.
      gsap.timeline()
        .from('.case-intro span',{y:8,duration:.42,ease:'power3.out'})
        .from('.case-intro i',{scaleX:0,duration:.62,ease:'power2.out'},.12)
        .from('.case-intro h1, .case-intro p',{
          y:10,stagger:.07,duration:.52,ease:'power3.out',
        },.08)
        .from('.case-study dl > div',{
          y:10,stagger:.05,duration:.46,ease:'power3.out',
        },.18)

      const blocks = '.case-study section, .case-study figure, .case-study > h2, .case-film, .case-cover'
      gsap.utils.toArray<HTMLElement>(blocks).forEach(block=>{
        gsap.from(block,{
          y:36,opacity:0,duration:.85,ease:'power3.out',scrollTrigger:reveal(block),
        })
      })
      const cover = video ?? document.querySelector('.case-cover img')
      if(cover && !cover.closest('.full-frame')) gsap.fromTo(cover,{yPercent:-3,scale:1.07},{yPercent:3,ease:'none',
        scrollTrigger:{trigger:cover.parentElement,start:'top bottom',end:'bottom top',scrub:.45}})
      const refresh = ()=>ScrollTrigger.refresh()
      const images = document.querySelectorAll<HTMLImageElement>('.case-study img')
      images.forEach(image=>{
        if(!image.complete) image.addEventListener('load',refresh,{once:true})
      })
      return ()=>{
        images.forEach(image=>image.removeEventListener('load',refresh))
        observer.disconnect()
        video?.pause()
      }
    })
    return ()=>media.revert()
  },[])
  return null
}
