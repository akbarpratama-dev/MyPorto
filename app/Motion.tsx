'use client'
import {useIndonesian} from './LanguageProvider'
import {mountParticles} from './heroMotion'
import {useEffect,useLayoutEffect,useRef,useState} from 'react'

// Positions are measured from the tie point on the paper. Angle follows the
// tension with its own inertia so the paper can keep swinging after recoil.
export function wireSpring(card:HTMLElement){
  const paper=card.querySelector<HTMLElement>('.paper-print,.job-sheet')!
  const hero=card.classList.contains('job-tether')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const events=new AbortController()
  const options={signal:events.signal}
  const cord=document.createElementNS('http://www.w3.org/2000/svg','svg')
  const path=document.createElementNS(cord.namespaceURI,'path')
  cord.setAttribute('aria-hidden','true')
  cord.classList.add('elastic-cord')
  cord.append(path)
  card.prepend(cord)
  const clamp=(value:number,max:number)=>Math.max(-max,Math.min(max,value))
  let x=0,y=0,vx=0,vy=0,angle=0,spin=0,frame=0,last=0
  let rest=0,scroll=window.scrollY,visible=false
  let drag:{id:number,x:number,y:number,time:number}|null=null

  function draw(){
    const end=rest+y
    const slack=Math.max(0,rest-Math.hypot(x,end))
    const bend=clamp(-vx*.014+spin*.035,26)+slack*.56
    path.setAttribute('d',`M0 0 Q${x*.5+bend} ${end*.5+slack*.8} ${x} ${end}`)
    paper.style.transform=`translate3d(${x}px,${y}px,0) rotate(${angle}deg)`
    const lift=Math.min(36,Math.hypot(x,y)*.13+Math.abs(angle)*.25)
    paper.style.boxShadow=`${3-clamp(x*.07,22)}px ${9+lift}px ${18+lift}px #30251938`
  }
  function measure(){
    rest=paper.offsetTop+(hero?-1:6)
    draw()
  }
  function tick(now:number){
    frame=0
    let remaining=Math.min(.05,(now-last)/1000)
    last=now
    // Short substeps keep a stretched cord stable on slower displays.
    while(remaining>0){
      const dt=Math.min(remaining,1/180)
      remaining-=dt
      if(!drag){
        const stretch=Math.hypot(x,y)
        const tension=Math.min(1,stretch/(hero?210:280))
        vx-=((hero?45:37)*x+4.3*vx)*dt
        vy-=((hero?175:132)*y+8.8*vy)*dt
        x+=vx*dt
        y+=vy*dt
        // Gravity pulls the tie point into an arc as the card swings.
        y-=Math.min(rest*.55,x*x/(rest*4))*dt*3*tension
      }
      const target=-Math.atan2(x,Math.max(rest*.6,rest+y)+(hero?50:165))*46
      spin+=((target-angle)*155-spin*12)*dt
      angle+=spin*dt
    }
    if(!drag && Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy)+Math.abs(angle)+Math.abs(spin)<.3){
      x=y=vx=vy=angle=spin=0
      draw()
      return
    }
    draw()
    wake()
  }
  function wake(){
    if(frame||reduced.matches)return
    if(performance.now()-last>70)last=performance.now()-8
    frame=requestAnimationFrame(tick)
  }
  function down(e:PointerEvent){
    if(reduced.matches||e.button!==0||drag)return
    e.preventDefault()
    drag={id:e.pointerId,x:e.clientX-x,y:e.clientY-y,time:e.timeStamp}
    vx=vy=0
    card.classList.add('pulling')
    paper.setPointerCapture(e.pointerId)
    wake()
  }
  function move(e:PointerEvent){
    if(reduced.matches)return
    if(!drag){
      if(e.pointerType!=='mouse'||e.buttons)return
      vx+=clamp(e.movementX*4,100)
      vy+=clamp(e.movementY*3,80)
      wake()
      return
    }
    if(e.pointerId!==drag.id)return
    const dt=Math.max(8,e.timeStamp-drag.time)/1000
    const nextX=e.clientX-drag.x
    const nextY=e.clientY-drag.y
    vx=clamp((nextX-x)/dt,950)
    vy=clamp((nextY-y)/dt,950)
    x=nextX
    y=nextY
    drag.time=e.timeStamp
    draw()
  }
  function release(e:PointerEvent){
    if(!drag||drag.id!==e.pointerId)return
    const carry=Math.max(0,1-(e.timeStamp-drag.time)/90)
    vx=carry*vx-clamp(x*3,1200)
    const recoil = hero ? 29 + 31*Math.exp(-Math.abs(y)/280) : 23
    vy=carry*vy-clamp(y*recoil,16800)
    spin+=clamp(x*1.6,270)
    drag=null
    card.classList.remove('pulling')
    wake()
  }
  function onScroll(){
    const dy=clamp(window.scrollY-scroll,90)
    scroll=window.scrollY
    if(!visible||drag||reduced.matches||Math.abs(dy)<.1)return
    vy=clamp(vy-Math.abs(dy)*(hero?31:9),2600)
    vx=clamp(vx+dy*(card.dataset.tilt==='1'?-1.3:1.3),310)
    wake()
  }
  function resetMotion(){
    if(!reduced.matches)return
    cancelAnimationFrame(frame)
    frame=x=y=vx=vy=angle=spin=0
    drag=null
    card.classList.remove('pulling')
    draw()
  }
  reduced.addEventListener('change',resetMotion,options)
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting})
  observer.observe(card)
  const resize=new ResizeObserver(measure)
  resize.observe(card)
  measure()
  if(hero&&!reduced.matches&&scroll<80){
    x=165;y=-rest-145;angle=-34;vx=-1300
    draw()
    wake()
  }
  paper.addEventListener('pointerdown',down,options)
  paper.addEventListener('pointermove',move,options)
  paper.addEventListener('lostpointercapture',release,options)
  window.addEventListener('scroll',onScroll,{...options,passive:true})
  return ()=>{
    events.abort()
    observer.disconnect()
    resize.disconnect()
    cancelAnimationFrame(frame)
    cord.remove()
    paper.style.removeProperty('transform')
    paper.style.removeProperty('box-shadow')
    card.classList.remove('pulling')
  }
}
export function JobTag(){
  const id = useIndonesian()
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>wireSpring(ref.current!),[])
 return <div className="job-tether" ref={ref}><div className="job-sheet">
  <small>{id ? "Hei, saya Akbar!" : "Hey, I'm Akbar!"}</small>
  <strong>{id ? "Terbuka untuk peluang kerja" : "Open to work"}</strong>
  <span className="job-meta">{id ? "tarik saya · sapa saya" : "pull me · say hi"}</span>
 </div></div>
}

export function TypeMotion(){
  const id = useIndonesian()
 useEffect(()=>{
   const cleanups=Array.from(document.querySelectorAll<HTMLElement>('.hero h1,.signature'), mountParticles)
   return ()=>cleanups.forEach(clean=>clean())
 },[id])
 return null
}

export function HeroEntrance(){
  const [opening,setOpening]=useState(false)
  useLayoutEffect(()=>{
    history.scrollRestoration = 'manual'
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    if (navigation?.type === 'reload') {
      if (location.hash) history.replaceState(history.state, '', location.pathname + location.search)
      window.scrollTo({top: 0, behavior: 'instant'})
    }

    if (location.hash || window.scrollY > 0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setOpening(true)
  },[])
  useEffect(()=>{
    if(!opening)return
    function finish(){setOpening(false)}
    const timer=window.setTimeout(finish,2210)
    const events=new AbortController()
    for(const event of ['keydown','pointerdown','wheel','touchstart']){
      window.addEventListener(event,finish,{signal:events.signal,passive:true})
    }
    return ()=>{clearTimeout(timer);events.abort()}
  },[opening])
  if(!opening)return <><TypeMotion/><JobTag/></>
  return <div className="opening" aria-hidden="true">
    <div className="opening-name">Akbar Pratama<span>.</span></div>
  </div>
}

export function SectionTransitions() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (preference.matches) continue

        const animation = entry.target.animate([
          {opacity: 0, transform: 'translateY(14px)', clipPath: 'inset(0 0 16% 0)'},
          {opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)'},
        ], {duration: 680, easing: 'cubic-bezier(.2,.7,.25,1)'})
        animations.add(animation)
        animation.onfinish = () => animations.delete(animation)
      }
    })

    const stopAnimations = () => {
      animations.forEach(animation => animation.cancel())
      animations.clear()
    }

    if (!preference.matches) {
      document.querySelectorAll('main > section h2, footer .contact-row h2')
        .forEach(heading => observer.observe(heading))
    }
    preference.addEventListener('change', stopAnimations)

    return () => {
      observer.disconnect()
      preference.removeEventListener('change', stopAnimations)
      stopAnimations()
    }
  }, [])

  return null
}
