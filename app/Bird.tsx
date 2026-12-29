'use client'
import {useIndonesian} from './LanguageProvider'
import {useEffect,useRef,useState} from 'react'
import './bird.css'

// Kotak bertepi atas datar yang boleh dihinggapi
const ledges='main .primary,main .tags li,.rail-buttons button,.arena,.receipt-links a,.details-button,.case-study dl div,.case-film,.case-cover,.gallery-contact'
// Badan burung rata dengan permukaan pada kemiringan dan jarak ini (terhadap lebarnya)
const restPitch=4.4,restHeight=.212
type Perch={el:Element;at:number;top:number;landed:boolean;giveUp:number;leave:number;nextAct:number
  act:'hop'|'peck'|'ruffle'|null;actStart:number;actTime:number;from:number;to:number}

export default function Bird(){
  const id = useIndonesian()
  const sprite=useRef<SVGSVGElement>(null)
  const food=useRef<HTMLSpanElement>(null)
  const feed=useRef<(x:number,y:number)=>void>(()=>{})
  const [paused,pause]=useState(false)
  const [score,count]=useState(0)
  useEffect(()=>{
    if(paused)return
    const bird=sprite.current!,bug=food.current!,home=document.querySelector<HTMLImageElement>('.flight img')
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let raf=0,until=0,x=0,y=0,tx=0,ty=0,dir=1,eating=false,started=0,ox=0,oy=0
    let last=0,pitch=0,phase=0,duration=0,fx=0,fy=0,side=1,look=1
    const wing=bird.querySelector('g')!
    let nextTurn=0
    let destination=1
    const introStart=performance.now()
    function patrol(now:number){
      const edge=Math.min(112,innerWidth*.18)
      if(now>=nextTurn){
        destination=x>innerWidth/2 ? -1 : 1
        tx=destination===1 ? innerWidth-edge : edge
        ty=120+Math.random()*Math.max(0,innerHeight-205)
        nextTurn=now+2200+Math.random()*1300
      }
      dir=destination
    }
    let vx=0,vy=0,pointerSpeed=0,pointerTime=0
    let perch:Perch|null=null,nextPerch=performance.now()+4000+Math.random()*5000,rest=0
    let mouseX=-999,mouseY=-999
    const between=(min:number,max:number)=>min+Math.random()*(max-min)
    const nearMouse=(px:number,py:number,distance:number)=>Math.hypot(px-mouseX,py-mouseY)<distance
    function choosePerch(now:number){
      const width=bird.clientWidth
      const clear:Perch[]=[],overText:Perch[]=[]
      document.querySelectorAll(ledges).forEach(el=>{
        const r=el.getBoundingClientRect()
        if(r.width<width*.7||r.top<150||r.top>innerHeight-50||r.left<0||r.right>innerWidth+1)return
        const margin=Math.min(r.width/2,width*.4)
        const at=between(margin,r.width-margin),px=r.left+at
        if(px<width/2||px>innerWidth-width/2||nearMouse(px,r.top,130))return
        // Tepi harus terlihat. Judul, tautan dan tombol di atasnya tidak boleh tertutup
        if(!el.contains(document.elementFromPoint(px,r.top+5)))return
        let text=false
        for(const dx of [-.35,0,.35]){
          const above=document.elementFromPoint(px+dx*width,r.top-width*.2)
          if(!above||above.closest('h1,h2,h3,a,button,li,header'))return
          text||=!!above.closest('p,small,strong,dt,dd')
        }
        ;(text?overText:clear).push({el,at,top:r.top,landed:false,giveUp:now+6000,leave:0,nextAct:0,act:null,actStart:0,actTime:0,from:at,to:at})
      })
      // Tempat tanpa teks kecil di belakangnya lebih diutamakan
      const options=clear.length?clear:overText
      perch=options[Math.floor(Math.random()*options.length)]||null
      if(!perch)nextPerch=now+1500
    }
    function takeOff(now:number){
      if(!perch)return
      if(perch.landed){
        // Lompat naik dulu, lalu kembali berkeliling
        if(Math.random()<.5)dir=-dir
        if(x<innerWidth*.25)dir=1
        else if(x>innerWidth*.75)dir=-1
        tx=x+dir*between(50,100);ty=Math.max(70,y-between(70,120))
        until=now+450;nextTurn=0
      }
      perch=null;nextPerch=now+between(7000,18000)
    }
    // Gerak kecil saat bertengger: melompat, mematuk, mengibas sayap, atau menoleh
    function fidget(p:Perch,r:DOMRect,now:number){
      const width=bird.clientWidth,pick=Math.random()
      p.nextAct=now+between(700,2200);p.actStart=now
      if(pick<.35){
        const margin=Math.min(r.width/2,width*.4)
        const to=Math.max(margin,Math.min(r.width-margin,p.at+(Math.random()<.5?-1:1)*between(14,34)))
        if(Math.abs(to-p.at)>6){p.act='hop';p.actTime=260;p.from=p.at;p.to=to;dir=Math.sign(to-p.at)}
        else dir=-dir
      }else if(pick<.6){p.act='peck';p.actTime=520}
      else if(pick<.78){p.act='ruffle';p.actTime=420}
      else dir=-dir
    }
    function blocked(){
      return motion.matches||!!document.querySelector('dialog[open],#menu:popover-open')
    }
    function reset(){
      cancelAnimationFrame(raf)
      raf=0;eating=false;last=0;rest=0
      if(perch){perch=null;nextPerch=performance.now()+between(4000,9000)}
      bird.style.display=bug.style.display='none'
      if(home)home.style.visibility=''
    }
    function wake(){
      if(raf||blocked())return
      vx=vy=0;nextTurn=0
      if(home){
        const r=home.getBoundingClientRect()
        x=r.bottom>0?r.left+r.width/2:innerWidth-54
        y=r.bottom>0?r.top+r.height/2:120
        until=performance.now()+850
        home.style.visibility='hidden'
      }else{
        // Halaman tanpa burung di hero: terbang masuk dari tepi kiri
        x=-60;y=innerHeight*.4;until=0
      }
      tx=x;ty=y
      bird.style.display='block';bird.style.visibility='hidden'
      raf=requestAnimationFrame(frame)
    }
    function frame(now:number){
      if(blocked()){reset();return}
      const width=bird.clientWidth,dt=Math.min(.045,(now-(last||now-16))/1000)
      last=now
      const prevY=y,prevX=x
      let angle=0,ruffle=0
      if(!perch&&!eating&&now>nextPerch&&!document.querySelector('.opening'))choosePerch(now)
      const ledge=perch?.el.getBoundingClientRect()
      if(perch&&ledge){
        // Lepas kalau permukaannya hilang, digulir cepat, atau didekati kursor
        const jolt=Math.abs(ledge.top-perch.top)
        perch.top=ledge.top
        if(!ledge.width||ledge.top<95||ledge.top>innerHeight-10||jolt>28||
          (perch.landed?now>perch.leave||nearMouse(x,y,75):now>perch.giveUp))takeOff(now)
      }
      if(document.querySelector('.opening')){
        const t=Math.max(0,Math.min(1,(now-introStart)/1980))
        x=innerWidth*(.08+.84*t)
        y=innerHeight*.5-70-44*Math.sin(Math.PI*t)
        pitch=-12*Math.cos(Math.PI*t)
        tx=innerWidth*.8
        ty=innerHeight*.36
        until=now+350
      }else if(eating){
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
      }else if(perch&&ledge&&perch.landed){
        const p=perch
        if(p.act&&now-p.actStart>=p.actTime){if(p.act==='hop')p.at=p.to;p.act=null}
        if(!p.act&&now>p.nextAct)fidget(p,ledge,now)
        const t=p.act?Math.min(1,(now-p.actStart)/p.actTime):0
        let lift=0
        angle=restPitch
        if(p.act==='hop'){p.at=p.from+(p.to-p.from)*t;lift=Math.sin(Math.PI*t)*9;ruffle=.5*Math.sin(Math.PI*t)}
        else if(p.act==='peck')angle+=11*Math.sin(Math.PI*2*t)**2
        else if(p.act==='ruffle')ruffle=Math.sin(Math.PI*t)
        x=ledge.left+p.at
        y=ledge.top-width*restHeight-lift
        vx=vy=0
        pitch+=(angle-pitch)*(1-Math.exp(-18*dt))
      }else if(perch&&ledge){
        // Datang dari atas, lalu turun pelan ke permukaan
        const floor=ledge.top-width*restHeight
        tx=ledge.left+perch.at
        const gap=Math.abs(tx-x)
        ty=floor-Math.min(60,Math.max(0,gap-8)*.7)
        if(gap>14)dir=Math.sign(tx-x)
        vx+=(12*(tx-x)-7*vx)*dt
        vy+=(12*(ty-y)-7*vy)*dt
        x+=vx*dt;y=Math.min(y+vy*dt,Math.max(y,floor))
        angle=gap<70?-9:Math.max(-14,Math.min(14,(ty-y)*.17))
        pitch+=(angle-pitch)*(1-Math.exp(-9*dt))
        if(gap<2.5&&Math.abs(y-floor)<2.5){
          perch.at=x-ledge.left;perch.landed=true
          perch.leave=now+between(3500,9000);perch.nextAct=now+between(500,1300)
        }
      }else{
        const idle=now>until
        if(idle)patrol(now)
        else if(Math.abs(tx-x)>24)dir=Math.sign(tx-x)
        const pull=idle?3.4:57
        const damping=idle?3.6:12
        vx+=(pull*(tx-x)-damping*vx)*dt
        vy+=(pull*(ty-y)-damping*vy)*dt
        x+=vx*dt;y+=vy*dt
        angle=Math.max(-18,Math.min(18,(ty-y)*.17))
        pitch+=(angle-pitch)*(1-Math.exp(-12*dt))
      }
      const speed=Math.min(1,Math.hypot(x-prevX,y-prevY)/dt/390)
      pointerSpeed*=Math.exp(-dt*5)
      phase+=dt*(15+Math.max(pointerSpeed,speed)*24)
      const flap=(.5+.5*Math.sin(phase))*(.82+.18*speed)
      // Bertengger: sayap terlipat di badan
      rest+=((perch?.landed?1:0)-rest)*(1-Math.exp(-9*dt))
      const folded=rest*(1-ruffle)
      const spread=(1-1.87*flap)*(1-folded)-.6*folded
      wing.setAttribute('transform','translate(188 93) rotate(-12) scale(1 '+spread+') rotate(12) translate(-188 -93)')
      const bob=eating||perch?.landed?0:Math.sin(now*Math.PI/1200)*3*(1-rest)
      look+=(dir-look)*(1-Math.exp(-11*dt))
      bird.style.visibility='visible'
      bird.style.transform='translate('+(x-width/2)+'px,'+(y-width*.233+bob)+'px) scaleX('+look+') rotate('+pitch+'deg)'
      raf=requestAnimationFrame(frame)
    }
    function follow(e:PointerEvent){
      if(eating||e.pointerType!=='mouse'||e.buttons||blocked())return
      mouseX=e.clientX;mouseY=e.clientY
      if(perch)return
      const now=performance.now();pointerSpeed=Math.min(1,Math.hypot(e.movementX,e.movementY)/Math.max(6,now-pointerTime));pointerTime=now
      wake()
      const offset=Math.min(72,innerWidth*.15)
      if(e.clientX<offset+56)side=1
      else if(e.clientX>innerWidth-offset-56)side=-1
      tx=e.clientX+side*offset
      ty=Math.min(innerHeight-34,Math.max(56,e.clientY-62))
      if(Math.abs(tx-x)<15)dir=-side
      nextTurn=0
      until=now+1250
    }
    feed.current=(targetX,targetY)=>{
      if(eating||blocked()||document.querySelector('.opening'))return
      if(perch){perch=null;nextPerch=performance.now()+between(6000,14000)}
      fx=targetX;fy=targetY
      nextTurn=0;vx=vy=0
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
    function refresh(){
      if(blocked())reset()
      else wake()
    }
    const observer=new MutationObserver(refresh)
    observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open'],childList:true})
    document.addEventListener('toggle',refresh,true)
    motion.addEventListener('change',refresh)
    window.addEventListener('resize',refresh)
    refresh()
    return ()=>{
      reset()
      window.removeEventListener('pointermove',follow)
      window.removeEventListener('click',click)
      observer.disconnect()
      document.removeEventListener('toggle',refresh,true)
      motion.removeEventListener('change',refresh)
      window.removeEventListener('resize',refresh)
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
    }}>{id ? "Beri makan burung" : "Feed the bird"}</button>
    <output>{score} {id?'tertangkap':'caught'}</output>
    <button className="link" onClick={()=>pause(!paused)}>{id ? (paused?'Bangunkan burung':'Istirahatkan burung') : paused?'Wake the bird':'Let the bird rest'}</button>
  </div>
}
