'use client'
import {useEffect,useRef,useState} from 'react'

export default function Bird(){
  const sprite=useRef<SVGSVGElement>(null)
  const food=useRef<HTMLSpanElement>(null)
  const feed=useRef<(x:number,y:number)=>void>(()=>{})
  const [paused,pause]=useState(false)
  const [score,count]=useState(0)
  useEffect(()=>{
    if(paused)return
    const bird=sprite.current!,bug=food.current!,home=document.querySelector<HTMLImageElement>('.flight img')!
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let raf=0,until=0,x=0,y=0,tx=0,ty=0,dir=1,eating=false,started=0,ox=0,oy=0
    let last=0,pitch=0,phase=0,duration=0,fx=0,fy=0,side=1,look=1
    const wing=bird.querySelector('g')!
    const headline=document.querySelector('h1')!
    let vx=0,vy=0,pointerSpeed=0,pointerTime=0
    function blocked(){
      return motion.matches||!!document.querySelector('dialog[open],#menu:popover-open')
    }
    function reset(){
      cancelAnimationFrame(raf)
      raf=0;eating=false;last=0
      bird.style.display=bug.style.display='none'
      home.style.visibility=''
    }
    function wake(){
      if(raf)return
      const r=home.getBoundingClientRect()
      x=r.bottom>0?r.left+r.width/2:innerWidth-54
      y=r.bottom>0?r.top+r.height/2:120
      home.style.visibility='hidden'
      bird.style.display='block';bird.style.visibility='hidden'
      raf=requestAnimationFrame(frame)
    }
    function frame(now:number){
      if(blocked()){reset();return}
      const width=bird.clientWidth,dt=Math.min(.045,(now-(last||now-16))/1000)
      last=now
      const prevY=y,prevX=x
      let angle=0
      if(eating){
        const t=Math.min(1,(now-started)/duration)
        const u=t*t*(3-2*t)
        x=ox+(tx-ox)*u
        y=oy+(ty-oy)*u-Math.sin(Math.PI*t)*Math.min(86,Math.max(0,Math.min(oy,ty)-40))
        pitch=angle=-16*Math.sin(t*Math.PI*2)+14*u
        if(t===1){
          eating=false;bug.style.display='none';count(n=>n+1);until=now+650
          ty=Math.max(55,ty-42);tx-=dir*14
          const burst=bug.nextElementSibling as HTMLElement
          burst.style.left=fx+'px';burst.style.top=fy+'px'
          burst.animate([{opacity:1,transform:'translate(-50%,-50%) scale(.3)'},{opacity:0,transform:'translate(-50%,-95%) scale(1.35)'}],{duration:420})
        }
      }else{
        if(now>until){
          const r=home.getBoundingClientRect()
          tx=r.bottom>0?r.left+r.width/2:innerWidth+90
          ty=r.bottom>0?r.top+r.height/2:110
          if(Math.hypot(tx-x,ty-y)<3){reset();return}
        }
        if(Math.abs(tx-x)>28)dir=Math.sign(tx-x)
        vx+=(65*(tx-x)-12*vx)*dt;vy+=(65*(ty-y)-12*vy)*dt
        x+=vx*dt;y+=vy*dt
        angle=Math.max(-18,Math.min(18,(ty-y)*.17))
        pitch+=(angle-pitch)*(1-Math.exp(-12*dt))
      }
      const speed=Math.min(1,Math.hypot(x-prevX,y-prevY)/dt/390)
      pointerSpeed*=Math.exp(-dt*5)
      phase+=dt*(10+Math.max(pointerSpeed,speed)*30)
      const flap=(.5+.5*Math.sin(phase))*(eating?.92:.23+.77*speed)
      wing.setAttribute('transform','translate(188 93) rotate(-12) scale(1 '+(1-1.87*flap)+') rotate(12) translate(-188 -93)')
      const bob=eating?0:Math.sin(now*Math.PI/1200)*3
      look+=(dir-look)*(1-Math.exp(-11*dt))
      bird.style.visibility='visible'
      bird.style.transform='translate('+(x-width/2)+'px,'+(y-width*.233+bob)+'px) scaleX('+look+') rotate('+pitch+'deg)'
      raf=requestAnimationFrame(frame)
    }
    function follow(e:PointerEvent){
      if(eating||e.pointerType!=='mouse'||e.buttons||blocked())return
      const now=performance.now();pointerSpeed=Math.min(1,Math.hypot(e.movementX,e.movementY)/Math.max(6,now-pointerTime));pointerTime=now
      wake()
      if(e.clientX<162)side=1
      else if(e.clientX>innerWidth-162)side=-1
      tx=e.clientX+side*126
      ty=Math.min(innerHeight-34,Math.max(116,e.clientY-55))
      const title=headline.getBoundingClientRect()
      if(ty>title.top-23&&ty<title.bottom+23){
        const above=title.top-32
        ty=above>=106&&e.clientY<title.top+title.height*.55?above:Math.min(innerHeight-34,title.bottom+30)
      }
      if(Math.abs(tx-x)<15)dir=-side
      until=performance.now()+3500
    }
    feed.current=(targetX,targetY)=>{
      fx=targetX;fy=targetY
      if(eating||blocked())return
      wake();eating=true;started=performance.now()
      dir=fx<bird.clientWidth? -1:fx>innerWidth-bird.clientWidth?1:fx>x?1:-1
      ox=x;oy=y
      // Position the beak tip at the insect at the final 14 degree pitch.
      tx=fx-dir*bird.clientWidth*.497;ty=fy+bird.clientWidth*.006
      duration=Math.min(820,360+Math.hypot(ox-tx,oy-ty)*.42)
      bug.style.display='block'
      bug.style.transform='translate('+(fx-10)+'px,'+(fy-10)+'px)'
    }
    function click(e:MouseEvent){
      const el=e.target
      if(!(el instanceof HTMLElement)||!e.detail||window.getSelection()?.toString()||
        el.closest('header,#menu,a,button,summary,dialog,.album,.hanging,.arena,.calendar,footer,.bird-controls'))return
      if(el.closest('main')&&!el.closest('.process,.abilities,.journey a'))feed.current(e.clientX,e.clientY)
    }
    window.addEventListener('pointermove',follow)
    window.addEventListener('click',click)
    window.addEventListener('resize',reset)
    return ()=>{
      reset()
      window.removeEventListener('pointermove',follow)
      window.removeEventListener('click',click)
      window.removeEventListener('resize',reset)
    }
  },[paused])
  return <div className="bird-controls">
    <svg ref={sprite} viewBox="0 0 400 186" className="companion" aria-hidden="true" fill="#fff0dc" stroke="#211109" strokeWidth="8" strokeLinejoin="round">
      <path d="M12 105 107 86 98 158Z" fill="#ff7411"/>
      <path d="M83 91 281 48 250 169 119 179Z"/>
      <path d="M123 174 197 113 246 165Z" stroke="none" fill="#c9c1dc"/>
      <path d="M225 9 324 31 267 100Z"/>
      <path d="M323 31 392 44 318 68Z" fill="#f04435"/>
      <circle cx="287" cy="46" r="8" fill="#211109" stroke="none"/>
      <g><path d="M132 105 166 10 231 83Z" fill="#ff6900"/><path d="M166 19 198 87 204 86Z" stroke="none" fill="#ffb849"/></g>
    </svg>
    <span className="bug" aria-hidden="true" ref={food}>🐞</span>
    <span className="crumbs" aria-hidden="true">✧ ✦ ✧</span>
    <button className="link" disabled={paused} onClick={e=>{
      const r=e.currentTarget.getBoundingClientRect()
      feed.current(innerWidth/2,Math.max(125,r.top-64))
    }}>Feed the bird</button>
    <output>{score} caught</output>
    <button className="link" onClick={()=>pause(!paused)}>{paused?'Resume bird':'Pause bird'}</button>
  </div>
}
