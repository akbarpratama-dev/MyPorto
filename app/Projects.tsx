'use client'

import {useRef} from 'react'
import {wireSpring} from './Motion'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import './projects.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const projects = [
  {name:'LaporWarga', category:'Civic reporting', repo:'LaporWarga', stack:'PHP · MySQL · Docker',
   result:'Residents can report local issues and track their status.', alt:'LaporWarga homepage with reporting and tracking options'},
  {name:'Lektura', category:'Academic chatbot', repo:'Lectura-ChatBot-AI', stack:'React · n8n · Supabase',
   result:'Students can ask questions and find answers in academic documents.', alt:'Lektura chat workspace for academic papers', live:'https://lectura-chat-bot-ai.vercel.app/'},
  {name:'Timerly', category:'Exam practice timer', repo:'Timerly', stack:'React · Tailwind CSS · Framer Motion',
   result:'Timerly helps students practice answering questions with a timer so they can manage their time per question during exams.', alt:'Timerly start screen for timed practice', live:'https://timerly-chi.vercel.app/'}
]

export default function Projects(){
  const root=useRef<HTMLElement>(null)
  useGSAP(()=>{
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      const lenis=new Lenis({autoRaf:false,anchors:false,prevent:el=>el.id==='menu'})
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
        gsap.fromTo(frame.querySelector('img'),{yPercent:-travel,scale:1+travel*.025},{
          yPercent:travel,ease:'none',
          scrollTrigger:{trigger:frame.closest('article'),start:'top bottom',end:'bottom top',scrub:.4}
        })
      })
    })
    return ()=>media.revert()
  },{scope:root})

  return <section ref={root} id="projects" tabIndex={-1} aria-labelledby="projects-heading">
    <h2 id="projects-heading">Selected projects</h2>
    <p className="pull-hint">Pull a photo sideways ↘</p>
    {projects.map((project,index)=>{
      const id=project.name.toLowerCase()
      return <article key={id} aria-labelledby={id}>
        <div className="project-title">
          <h3 id={id}>{project.name}</h3>
          <p>{project.result}</p>
        </div>
        <div className="hanging" data-tilt={index===1?1:-1}>
          <div className="paper-print">
            <div className="print-window">
              <img src={'/'+id+'.webp'} alt={project.alt} draggable={false} loading="lazy"/>
            </div>
            <div className="caption"><span>0{index+1}</span>{project.category}</div>
          </div>
        </div>
        <div className="project-info">
          <p>{project.stack}</p>
          <div className="flex flex-wrap gap-5 items-center">
            {project.live && <a className="primary" href={project.live}>Live demo ↗</a>}
            <a className="link" href={'https://github.com/akbarpratama-dev/'+project.repo}>GitHub ↗</a>
          </div>
        </div>
      </article>
    })}
  </section>
}
