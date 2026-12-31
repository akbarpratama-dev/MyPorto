'use client'
import {useIndonesian} from './LanguageProvider'
import Arrow from './Arrow'
import {useEffect,useRef,useState} from 'react'
import './journey.css'
import type {Memory} from './journeyData'
import PrintViewer from './PrintViewer'
import Sticker from './Sticker'
import PressClip from './PressClip'

const pages=[['gemastik2','EduMatch mobile interface'],['gemastik3','Survey and recommendations'],['gemastik1','EduMatch project identity']]
export default function Journey({memories}:{memories:Memory[]}){
  const id = useIndonesian()
 const board=useRef<HTMLDivElement>(null)
 const gemastik=memories.findIndex(m=>m.key==='3')
 const [selected,select]=useState(0),[page,flip]=useState(0)
 const deck=useRef<HTMLButtonElement>(null)
 const turning=useRef(false)
 async function advance(){
  if(turning.current)return
  turning.current=true
  const front=(document.querySelector('.print-viewer[open]')||deck.current)?.querySelector('.deck-sheet')
  if(front&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   await front.animate([{transform:'none'},{transform:'translate(10%,-7%) rotate(6deg) scale(.94)',opacity:.12}],{duration:560,easing:'cubic-bezier(.32,.02,.35,1)'}).finished
  }
  flip(p=>(p+1)%pages.length);turning.current=false
 }
 const [lifted,setLifted]=useState<number|null>(null)
 function open(index:number){
  select(index);setLifted(index)
 }
 useEffect(()=>{
  const area=board.current!,cards=Array.from(area.querySelectorAll<HTMLElement>('.memory'))
  const route=area.querySelector<SVGSVGElement>('.route')!,plane=area.querySelector<SVGSVGElement>('.plane')!
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let followY=NaN,lastTime=0,flown=NaN
  const shown:number[]=[]
  let stations:{y:number,d:number}[]=[],frame=0
  // Points along the route with the distance flown so far. Asking the SVG path for
  // them is too slow on phones, so the curves are worked out here once per layout.
  let samples:{x:number,y:number,d:number}[]=[],height=0
  function addCurve(x1:number,y1:number,x2:number,y2:number,x3:number,y3:number){
   const {x:x0,y:y0}=samples.at(-1)!
   for(let i=1;i<=60;i++){
    const t=i/60,u=1-t,last=samples.at(-1)!
    const x=u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3
    const y=u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3
    samples.push({x,y,d:last.d+Math.hypot(x-last.x,y-last.y)})
   }
   return ' C '+[x1,y1,x2,y2,x3,y3].join(' ')
  }
  function pointAt(distance:number){
   let low=0,high=samples.length-1
   while(high-low>1){
    const middle=(low+high)>>1
    if(samples[middle].d<=distance)low=middle
    else high=middle
   }
   const a=samples[low],b=samples[high],t=Math.max(0,Math.min(1,(distance-a.d)/(b.d-a.d||1)))
   return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}
  }
  function draw(){
   frame=0
   const goal=innerHeight*.57-area.getBoundingClientRect().top
   const now=performance.now(),dt=Math.min(60,now-lastTime)
   lastTime=now
   followY=Number.isFinite(followY)?followY+(goal-followY)*(1-Math.exp(-dt/80)):goal
   const y=motion.matches?goal:followY
   if(!motion.matches&&Math.abs(goal-followY)>.2)queue()
   let distance=0
   for(let i=1;i<stations.length;i++){
    const a=stations[i-1],b=stations[i]
    const t=Math.min(1,Math.max(0,(y-a.y)/(b.y-a.y)))
    distance=a.d+(b.d-a.d)*t
    if(t<1)break
   }
   const length=stations.at(-1)!.d
   if(motion.matches)distance=length
   // Away from the route the plane stays parked, so there is nothing to redraw.
   if(distance!==flown){
    flown=distance
    const point=pointAt(distance),end=pointAt(Math.min(length,distance+2)),start=pointAt(Math.max(0,distance-2))
    const angle=Math.atan2(end.y-start.y,end.x-start.x)*180/Math.PI
    plane.style.transform='translate('+point.x+'px,'+point.y+'px) translate(-50%,-50%) rotate('+angle+'deg)'
    // The route only ever goes down, so cutting it at the plane shows exactly the part already flown.
    route.style.clipPath='inset(-20px -20px '+(height-point.y)+'px -20px)'
   }
   cards.forEach((card,i)=>{
    const t=motion.matches?1:Math.max(0,Math.min(1,(y-card.offsetTop+innerHeight*.45)/(innerHeight*.53)))
    if(t===shown[i])return
    shown[i]=t
    card.style.setProperty('--remaining',String((1-t)**2))
   })
  }
  function queue(){if(!frame)frame=requestAnimationFrame(draw)}
  function layout(){
   const width=area.clientWidth
   height=area.clientHeight
   flown=NaN
   let x=width*.47,y=0,curve='M '+x+' 0'
   stations=[{y:0,d:0}]
   samples=[{x,y,d:0}]
   cards.forEach((card,i)=>{
    const right=i%2===0
    const nx=card.offsetLeft+card.offsetWidth*(right?.36:.64)
    const ny=card.offsetTop+card.offsetHeight*.28
    const mid=(y+ny)/2
    curve+=addCurve(x,mid,nx,mid,nx,ny)
    stations.push({y:ny,d:samples.at(-1)!.d})
    x=nx;y=ny
   })
   const landing=height-15,landingX=width*.7
   curve+=addCurve(x,y+65,landingX-85,landing,landingX,landing)
   stations.push({y:landing,d:samples.at(-1)!.d})
   route.querySelector('.trail')!.setAttribute('d',curve)
   draw()
  }
  const observer=new ResizeObserver(layout);observer.observe(area);cards.forEach(c=>observer.observe(c))
  layout();window.addEventListener('scroll',queue,{passive:true});motion.addEventListener('change',queue)
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);motion.removeEventListener('change',queue)}
 },[memories])
 function visual(i:number){
  if(memories[i].image) return <img src={memories[i].image} alt={memories[i].title}/>
  const key=memories[i].key
  if(key==='0')return <span className="year-art">2018</span>
  if(key==='1')return <img src="/journey/community.webp" alt={id?'Pertemuan komunitas GDGoC UII pada Juli 2025':'GDGoC UII community gathering in July 2025'}/>
  if(key==='2'||key==='5')return <img src={key==='2'?'/journey/hackathon.webp':'/enteef.webp'} alt={memories[i].title} style={{objectFit:key==='5'?'contain':undefined}}/>
  if(key==='6')return <svg width="60%" height="72%" viewBox="0 0 120 80" role="img" aria-label={id?'Pengajar di depan papan tulis':'A teacher at a whiteboard'} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><rect x="46" y="9" width="66" height="42" rx="3" fill="var(--secondary)"/><path d="M76 52v15m-12 3 12-4 12 4M65 21h31M80 31h16"/><circle cx="29" cy="23" r="9" fill="var(--accent)"/><path d="M15 56V43q0-8 10-8h10l14 8 17-19M22 43v28m12-27v27"/></svg>
  return <img key={page} className="deck-sheet" src={'/journey/'+pages[page][0]+'.webp'} alt={id?['Tampilan aplikasi EduMatch','Survei dan rekomendasi','Logo EduMatch'][page]:pages[page][1]}/>
 }
 return <section className="chapter journal" id="journey" tabIndex={-1}>
  <h2>{id ? "Perjalanan sejauh ini" : "My journey so far"}</h2>
  <div ref={board} className="journal-board sticker-surface">
   <svg className="route" aria-hidden="true"><path className="trail"/></svg>
   <svg className="plane" viewBox="0 0 54 42" aria-hidden="true"><path d="M2 2 52 21 2 40 12 21Z M12 21 52 21 17 29 2 40" stroke="#40392f" fill="#fff" strokeWidth="1.6"/></svg>
   {memories.map((m,i)=><article className="memory" key={m.key ?? m.title} data-memory={m.key}>
    {m.key==='dicoding'&&<PressClip/>}
    <div className="journey-print" role="button" tabIndex={0} aria-label={(id?'Lihat ':'View ')+m.title}
      onClick={()=>open(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}}}
      style={{visibility:lifted===i?'hidden':undefined,cursor:'pointer'}}>
     <button ref={i===gemastik?deck:undefined} className={'journal-image '+(i===gemastik?'deck':'')} onClick={e=>{if(i===gemastik){e.stopPropagation();advance()}}} aria-label={i===gemastik?(id?'Gambar EduMatch berikutnya':'Next EduMatch project image'):(id?'Lihat ':'View ')+m.title}>{i===gemastik&&<img className="under-sheet" src={'/journey/'+pages[(page+1)%3][0]+'.webp'} alt=""/>}{visual(i)}{i===gemastik&&<small>{page+1} / 3 ↻</small>}</button>
     <div className="journal-caption"><small>{m.year}</small><h3>{m.title}</h3><p>{m.caption}</p><button className="link details-button" onClick={e=>{e.stopPropagation();open(i)}}>{id ? "Lihat detail" : "View details"} <Arrow/></button></div>
    </div>
   </article>)}
   <Sticker name="book" label={id?'Buku catatan':'Notebook'} x={.78} card="0"/>
   <Sticker name="gdgoc" label="GDGoC" x={.81} card="1"/>
   <Sticker name="flag" label={id?'Bendera finis':'Finish flag'} x={.77} card="3"/>
   <Sticker name="globe" label="Globe" x={.21} card="5"/>
   <span aria-hidden="true" className="journey-dock"/>
  </div>
  <details className="credentials"><summary>{id ? "Beberapa hal yang saya pelajari" : "A few things I’ve learned"}</summary><a href="https://www.dicoding.com/certificates/KEXL1V1LMXG2">{id ? "Dasar JavaScript" : "JavaScript fundamentals"} · 2024 <Arrow/></a><a href="https://www.dicoding.com/certificates/72ZDKG50LPYW">{id ? "Pengembangan back-end" : "Back-end development"} · 2026 <Arrow/></a></details>
  {lifted!==null&&board.current&&<PrintViewer portrait origin={board.current.querySelectorAll<HTMLElement>('.journey-print')[selected]} label={memories[selected].title}
   front={<><div className="journal-image">{visual(selected)}</div><strong>{memories[selected].title}</strong></>}
   back={<><small>{memories[selected].year}</small><h3>{memories[selected].title}</h3><p>{memories[selected].detail}</p></>}
   controls={selected===gemastik?<button onClick={advance}>{id ? "Gambar berikutnya" : "Next image"} · {page+1}/3 ↻</button>:undefined}
   onDismiss={()=>setLifted(null)}/>}
 </section>
}
