'use client'
import {useIndonesian} from './LanguageProvider'

import Arrow from './Arrow'
import {useEffect, useRef, useState} from 'react'
import {wireSpring} from './Motion'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './projects.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

import type {Project} from './projectData'
import {ProjectLink} from './ProjectTransition'

export default function Projects({projects}:{projects:Project[]}){
  const id = useIndonesian()
  const root=useRef<HTMLElement>(null)
  const [failedVideos, setFailedVideos] = useState<string[]>([])

  useEffect(() => {
    // With reduced motion the posters stay still.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const videos = Array.from(root.current!.querySelectorAll('video'))
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement
        if (entry.isIntersecting && entry.intersectionRatio >= .25) {
          void video.play().catch(() => {
            // Some browser settings block autoplay. Keep the poster visible.
          })
        } else {
          video.pause()
        }
      }
    }, {threshold: .25})
    videos.forEach(video => observer.observe(video))
    return () => {
      observer.disconnect()
      videos.forEach(video => video.pause())
    }
  }, [])

  useGSAP(()=>{
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      const journeyBoard = document.querySelector('#journey .journal-board')
      let trackingJourneySwipe = false
      const lenis = new Lenis({
        autoRaf: false,
        anchors: false,
        syncTouch: true,
        touchInertiaExponent: 1.1,
        prevent: element => element.id === 'menu',
        virtualScroll: gesture => {
          const {event} = gesture
          if (event instanceof TouchEvent) {
            if (event.type === 'touchstart') {
              trackingJourneySwipe = event.touches.length === 1 && !!journeyBoard &&
                event.composedPath().includes(journeyBoard)
            }
            if (!trackingJourneySwipe || event.touches.length > 1) return false
            if (event.type === 'touchmove') gesture.deltaY *= .86
            if (event.type === 'touchend') trackingJourneySwipe = false
            return true
          }

          if (event.type !== 'wheel' || !journeyBoard || !gesture.deltaY) return true

          const bounds = journeyBoard.getBoundingClientRect()
          const queuedDistance = lenis.targetScroll - window.scrollY
          const flightProgress = window.innerHeight * .57 - bounds.top + queuedDistance
          const clampToRoute = (position: number) => Math.max(0, Math.min(bounds.height, position))
          const distanceOnRoute = clampToRoute(flightProgress + gesture.deltaY) - clampToRoute(flightProgress)
          gesture.deltaY -= distanceOnRoute * .20
          return true
        },
      })
      const frame=(seconds:number)=>lenis.raf(seconds*1000)
      lenis.on('scroll',ScrollTrigger.update)
      gsap.ticker.add(frame)
      const cleanups=Array.from(root.current!.querySelectorAll<HTMLElement>('.hanging'),wireSpring)
      return ()=>{
        cleanups.forEach(clean=>clean())
        gsap.ticker.remove(frame)
        lenis.destroy()
      }
    })
    media.add({motion:'(prefers-reduced-motion: no-preference)',small:'(max-width:767px)'},ctx=>{
      if(!ctx.conditions?.motion) return
      const travel=ctx.conditions.small ? 2 : 4
      root.current!.querySelectorAll('.print-window').forEach(frame=>{
        gsap.fromTo(frame.querySelector('img, video'),{yPercent:-travel,scale:1+travel*.025},{
          yPercent:travel,ease:'none',
          scrollTrigger:{trigger:frame.closest('article'),start:'top bottom',end:'bottom top',scrub:.4}
        })
      })
    })
    return ()=>media.revert()
  },{scope:root})

  return <section ref={root} id="projects" tabIndex={-1} aria-labelledby="projects-heading">
    <h2 id="projects-heading">{id ? "Hal-hal yang pernah saya buat" : "Things I’ve made"}</h2>
    {projects.slice(0,4).map((project,index)=>{
      const key=project.slug || project.name.toLowerCase()
      const cover=project.cover || '/'+key+'.webp'
      const Print = project.slug ? ProjectLink : 'div'
      return <article key={key} aria-labelledby={key}>
        <div className="project-title">
          <h3 id={key}>{project.name}</h3>
          <p>{project.result}</p>
        </div>
        <div className="hanging" data-tilt={index===1?1:-1}>
          <Print className="paper-print" slug={project.slug} title={project.name}>
            <div className="print-window">
              {project.video && !failedVideos.includes(key)
                ? <video src={project.video} poster={cover}
                    preload="none" muted loop playsInline aria-label={id?'Demo '+project.name:project.name+' walkthrough'}
                    onError={() => setFailedVideos(failed => [...failed, key])}/>
                : <img src={cover} alt={project.alt} draggable={false} loading="lazy"/>
              }
            </div>
            <div className="caption"><span>0{index+1}</span>{project.category}</div>
          </Print>
        </div>
        <div className="project-info">
          <p>{project.stack}</p>
          <div className="flex flex-wrap gap-5 items-center">
            {project.slug && <ProjectLink slug={project.slug} title={project.name} className="primary">{id ? "Lihat proyek" : "View project"} <Arrow/></ProjectLink>}
            {project.live && <a className="primary" href={project.live}>{id ? "Coba langsung" : "Try it"} <Arrow/></a>}
            {project.repo && <a className="link" href={'https://github.com/akbarpratama-dev/'+project.repo}>GitHub <Arrow/></a>}
          </div>
        </div>
      </article>
    })}
    <div className="more-projects">
      <ProjectLink href="/projects" title={id?'Proyek':'Projects'} label={id?'Lihat proyek lainnya':'See more projects'} className="primary">{id ? "Lihat proyek lainnya" : "See more projects"} <Arrow/></ProjectLink>
    </div>
  </section>
}
