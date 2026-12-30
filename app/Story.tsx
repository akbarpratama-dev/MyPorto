'use client'
import {useIndonesian} from './LanguageProvider'
import services from './services.id.json'
import {useEffect,useRef} from 'react'

export function ScrollRevealText({text}:{text:string}){
 const ref=useRef<HTMLParagraphElement>(null)
 useEffect(()=>{
  const el=ref.current!
  const spans=Array.from(el.querySelectorAll<HTMLSpanElement>('[data-w]'))
  const reduced=matchMedia('(prefers-reduced-motion:reduce)')
  if(reduced.matches){spans.forEach(s=>{s.style.opacity='1'});return}
  let mids:number[]=[],frame=0
  const shown:string[]=[]
  // Word positions only change when the paragraph is laid out again, so scrolling
  // needs a single measurement instead of one per word.
  function measure(){
   const top=el.getBoundingClientRect().top
   mids=spans.map(span=>{
    const box=span.getBoundingClientRect()
    return box.top-top+box.height/2
   })
   update()
  }
  function update(){
   frame=0
   const line=window.innerHeight*.65-el.getBoundingClientRect().top
   spans.forEach((span,i)=>{
    const t=Math.max(0,Math.min(1,(line-mids[i])/110))
    const opacity=(.18+t*.82).toFixed(3)
    if(shown[i]===opacity)return
    shown[i]=opacity
    span.style.opacity=opacity
   })
  }
  function queue(){frame ||= requestAnimationFrame(update)}
  const resize=new ResizeObserver(measure)
  resize.observe(el)
  measure()
  window.addEventListener('scroll',queue,{passive:true})
  window.addEventListener('resize',queue)
  return ()=>{
   resize.disconnect()
   cancelAnimationFrame(frame)
   window.removeEventListener('scroll',queue)
   window.removeEventListener('resize',queue)
  }
 },[text])
 return <p ref={ref}>
  {text.split(' ').map((w,i)=><span key={i} data-w="" style={{opacity:'.18'}}>{w}{' '}</span>)}
 </p>
}

const capabilities=[
  {name:'Frontend Development', focus:'Build', tools:['React', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Framer Motion', 'HTML', 'CSS'],
   text:'I build responsive, interactive web interfaces that are comfortable to use on any screen size.'},
  {name:'Backend Development', focus:'Connect', tools:['Laravel', 'Node.js', 'PHP', 'MySQL', 'Supabase', 'Docker'],
   text:'I develop APIs, manage databases, and connect the parts of an app so they work together.'},
  {name:'UI/UX Design', focus:'Design', tools:['Figma', 'Canva', 'Illustrator', 'Photoshop'],
   text:'I design how an app flows and looks, starting with simple wireframes and ending with a prototype you can try.'},
  {name:'Workflow Automation', focus:'Simplify', tools:['n8n', 'JavaScript', 'REST APIs', 'Supabase'],
   text:'If a job has to be done over and over, I like finding a way to make it run on its own.'},
  {name:'Game Development', focus:'Experiment', tools:['Unity', 'JavaScript', 'Matter.js'],
   text:'I like playing with game mechanics, physics, and ideas that sound a little strange until you can play them.'},
]
const process=[
  ['Understand','Who will use it?','I start with the task and find out where people get stuck.','?'],
  ['Design','Sketch the flow.','I map the shortest path through the task, then sketch the screens in Figma.','▤'],
  ['Develop','Make it work.','I build one working flow at a time, from the interface down to the data.','</>'],
  ['Test','Try to break it.','I try empty inputs, slow connections and smaller screens.','✓'],
  ['Deliver','Hand it over.','I share a working version, write down how to run it and ask for feedback.','↗']
]
export {default as Journey} from './Journey'

export function Capabilities(){
  const id = useIndonesian()
  const root = useRef<HTMLElement>(null)
  useEffect(()=>{
    // Touch screens have no hover, so the row crossing the middle of the screen lights up.
    const observer = new IntersectionObserver(entries=>{
      for(const entry of entries) entry.target.toggleAttribute('data-reading',entry.isIntersecting)
    },{rootMargin:'-50% 0px -50% 0px'})
    root.current!.querySelectorAll('article').forEach(row=>observer.observe(row))
    return ()=>observer.disconnect()
  },[])
  return <section ref={root} className="chapter abilities" id="capabilities" tabIndex={-1}>
    <h2>{id ? "Apa yang bisa saya bantu?" : "What can I help with?"}</h2>
    {capabilities.map(({name,text,focus,tools},i)=><article key={name}>
      <small>0{i+1}</small>
      <div className="service-name">
        <small>{id?services[i].focus:focus}</small>
        <h3>{name}</h3>
        <p>{id?services[i].text:text}</p>
      </div>
      <ul className="tags">{tools.map(t=><li key={t}>{t}</li>)}</ul>
      <span className="service-arrow" aria-hidden="true">→</span>
    </article>)}
  </section>
}

function Sketch({index}:{index:number}){
  const art=[
    <g key="question"><circle cx="79" cy="61" r="34"/><path d="m103 85 31 33 8-8-33-30M70 53q10-21 21-5t-11 18v6M80 80v2"/></g>,
    <g key="design"><path d="M32 29h116v84H32zM32 46h116M41 37h2m6 0h2M45 58h38v44H45zM45 58l38 44m-38 0 38-44M94 60h42M94 72h30M94 92h23"/></g>,
    <g key="code"><path d="M63 45 32 71l31 27M117 45l31 26-31 27M104 29 77 113"/></g>,
    <g key="test"><path d="M43 36h95v85H43zM75 37v-9h32v9M60 61l6 6 10-13m-16 32 6 6 10-13M85 62h35M85 88h33"/></g>,
    <g key="ship"><path d="M24 58 151 26l-38 95-28-34-17 18-4-31zM64 74l87-48-66 61M68 105l-4-31"/></g>
  ]
  return <svg aria-hidden="true" viewBox="0 0 180 145" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4">
    <circle cx="92" cy="74" r="55" fill="#ffbd72" stroke="none"/>{art[index]}
  </svg>
}
export function Process(){
  const rail=useRef<HTMLOListElement>(null)
  function move(dir:number){
    const el=rail.current!
    el.scrollBy({left:dir*(el.children[1].getBoundingClientRect().left-el.children[0].getBoundingClientRect().left),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  }
  return <section className="chapter process" id="process" tabIndex={-1}>
    <h2>How I work</h2>
    <div className="rail-buttons"><button aria-label="Previous step" onClick={()=>move(-1)}>←</button><button aria-label="Next step" onClick={()=>move(1)}>→</button></div>
    <ol ref={rail} aria-label="Five steps" tabIndex={0}>{process.map(([name,title,text],i)=><li key={name}>
      <div className="sketch"><Sketch index={i}/><h3>{name}</h3></div>
      <small>0{i+1} / 05</small><strong>{title}</strong><p>{text}</p>
    </li>)}</ol>
  </section>
}
