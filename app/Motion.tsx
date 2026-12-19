'use client'
import {useEffect,useRef} from 'react'

// Elastic card on a string: brushing it with the pointer nudges it, and it springs
// back with a lively recoil — the harder the fling, the harder the bounce.
export function wireSpring(card:HTMLElement){
 const sheet=card.querySelector<HTMLElement>('.paper-print,.job-sheet')!
 let x=0,y=0,vx=0,vy=0,frame=0,last=0,held=false,startX=0,startY=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 function draw(){
  sheet.style.transform='translate('+x+'px,'+y+'px) rotate('+(-x*.14)+'deg)'
  sheet.style.boxShadow=(4-x*.16)+'px '+(12+Math.abs(y)*.3)+'px 26px #30251938'
  card.style.setProperty('--stretch',Math.hypot(x,card.clientTop+sheet.offsetTop+y)+'px')
  card.style.setProperty('--swing',-Math.atan2(x,Math.max(1,sheet.offsetTop+y))+'rad')
 }
 function tick(time:number){
  frame=0
  const dt=Math.min(.025,(time-last)/1000);last=time
  // Stiffer spring + lighter damping than before = more visible "mental" recoil.
  vx+=(-180*x-7*vx)*dt;vy+=(-200*y-7*vy)*dt
  x+=vx*dt;y+=vy*dt
  if(Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy)<.25){x=y=vx=vy=0;draw();return}
  draw();frame=requestAnimationFrame(tick)
 }
 function wake(){if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}}
 function down(e:PointerEvent){if(reduced.matches||e.button!==0)return;held=true;startX=e.clientX-x;startY=e.clientY-y;cancelAnimationFrame(frame);frame=0;sheet.setPointerCapture(e.pointerId)}
 function move(e:PointerEvent){if(!held)return;x=112*Math.tanh((e.clientX-startX)/112);y=135*Math.tanh((e.clientY-startY)/150);vx=vy=0;draw()}
 function release(){if(held){held=false;wake()}}
 // Brushed by a passing pointer (no grab needed): shove it along the pointer's motion.
 function bump(e:PointerEvent){if(held||reduced.matches||e.pointerType!=='mouse')return
  vx+=Math.max(-260,Math.min(260,e.movementX*11));vy+=Math.max(-120,Math.min(200,e.movementY*7+34));wake()}
 sheet.addEventListener('pointerdown',down);sheet.addEventListener('pointermove',move);sheet.addEventListener('lostpointercapture',release)
 sheet.addEventListener('pointerenter',bump);sheet.addEventListener('pointermove',bump)
 return ()=>{cancelAnimationFrame(frame);sheet.removeEventListener('pointerdown',down);sheet.removeEventListener('pointermove',move);sheet.removeEventListener('lostpointercapture',release);sheet.removeEventListener('pointerenter',bump);sheet.removeEventListener('pointermove',bump)}
}

export function JobTag(){
 const ref=useRef<HTMLDivElement>(null)
 useEffect(()=>wireSpring(ref.current!),[])
 return <div className="job-tether" ref={ref}><div className="job-sheet">
  <small>Hi, I'm Akbar</small>
  <strong>Open to work</strong>
  <span className="job-meta">pull me · say hi</span>
 </div></div>
}

type Dot={x:number,y:number,dx:number,dy:number,vx:number,vy:number,r:number,g:number,b:number}
export function TypeMotion(){
 useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const clean=Array.from(document.querySelectorAll<HTMLElement>('.hero h1,.signature')).map(el=>{
   const hero=el.tagName==='H1',source=hero?el:el.querySelector('span')!
   const canvas=document.createElement('canvas'),ring=document.createElement('i')
   canvas.className='type-cloud';ring.className='type-ring';ring.textContent='CLICK'
   const ctx=canvas.getContext('2d')!;el.append(canvas,ring)
   let dots:Dot[]=[],frame=0,w=0,h=0,px=-999,py=-999,active=false
   const pad=150
   function measure(){
    canvas.style.display='none';el.classList.remove('type-live')
    const r=el.getBoundingClientRect();w=Math.ceil(r.width)+pad*2;h=Math.ceil(r.height)+pad*2
    canvas.width=w;canvas.height=h;dots=[]
    const mask=document.createElement('canvas');mask.width=w;mask.height=h
    const m=mask.getContext('2d',{willReadFrequently:true})!
    const walk=document.createTreeWalker(source,NodeFilter.SHOW_TEXT)
    for(let node=walk.nextNode();node;node=walk.nextNode()){
     if(node.parentElement===ring||!node.textContent?.trim())continue
     const css=getComputedStyle(node.parentElement!);m.font=css.fontWeight+' '+css.fontSize+' '+css.fontFamily
     for(let i=0;i<node.textContent.length;i++){
      const ch=node.textContent[i];if(ch===' ')continue
      const range=document.createRange();range.setStart(node,i);range.setEnd(node,i+1)
      const b=range.getBoundingClientRect(),metrics=m.measureText(ch)
      // Accent word gets warm dots, the rest ink dots.
      const warm=hero&&node.parentElement!==el
      m.fillStyle=warm?'#ff7411':'#302820'
      const baseline=b.top-r.top+pad+(b.height+metrics.fontBoundingBoxAscent-metrics.fontBoundingBoxDescent)/2
      m.fillText(ch,b.left-r.left+pad,baseline)
     }
    }
    const data=m.getImageData(0,0,w,h).data,step=el.clientWidth<600?3:4
    for(let y=pad-20;y<h-pad+20;y+=step)for(let x=pad-10;x<w-pad+10;x+=step){
     let k=(y*w+x)*4;if(data[k+3]>100){const warm=data[k]>180;dots.push({x,y,dx:0,dy:0,vx:0,vy:0,r:warm?255:48,g:warm?116:40,b:warm?17:32})}
    }
    el.classList.add('type-live');canvas.style.display='block';render()
   }
   function render(){
    ctx.clearRect(0,0,w,h);let energy=0
    for(const d of dots){
     const x=d.x+d.dx-px,y=d.y+d.dy-py,r=Math.hypot(x,y)||1,force=Math.max(0,100-r)*.2
     d.vx=(d.vx+force*x/r-d.dx*.03)*.88;d.vy=(d.vy+force*y/r-d.dy*.03)*.88
     d.dx+=d.vx;d.dy+=d.vy
     const m=Math.abs(d.vx)+Math.abs(d.vy);energy=Math.max(energy,m+Math.abs(d.dx)*.01+Math.abs(d.dy)*.01)
     // Dots heat from ink/orange toward red as they fly, cool back when they settle.
     const heat=Math.min(1,m/14)
     ctx.fillStyle='rgb('+Math.round(d.r+(240-d.r)*heat)+','+Math.round(d.g+(68-d.g)*heat)+','+Math.round(d.b+(53-d.b)*heat)+')'
     ctx.fillRect(d.x+d.dx,d.y+d.dy,2.6,2.6)
    }
    if((energy>.35||active)&&!reduced.matches)frame=requestAnimationFrame(render)
    else frame=0
   }
   function wake(){if(!frame&&!reduced.matches)frame=requestAnimationFrame(render)}
   function move(e:PointerEvent){if(reduced.matches||e.pointerType==='touch')return;const r=el.getBoundingClientRect();px=e.clientX-r.left+pad;py=e.clientY-r.top+pad;active=true;ring.style.cssText='display:grid;left:'+(px-pad)+'px;top:'+(py-pad)+'px';wake()}
   function leave(){active=false;px=py=-999;ring.style.display='none';wake()}
   function burst(e:MouseEvent){if(reduced.matches||(e.target as Element).closest('a,button,.job-tether'))return;const r=el.getBoundingClientRect()
    for(const d of dots){const theta=Math.atan2(d.y-pad-e.clientY+r.top,d.x-pad-e.clientX+r.left)+Math.random()*.5-.25;const speed=42+Math.random()*95;d.vx+=Math.cos(theta)*speed;d.vy+=Math.sin(theta)*speed}wake()}
   const zone=hero?el.closest('.hero')!:el
   const resize=new ResizeObserver(measure);resize.observe(el)
   el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);zone.addEventListener('click',burst as EventListener)
   return ()=>{resize.disconnect();cancelAnimationFrame(frame);canvas.remove();ring.remove();el.classList.remove('type-live');el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);zone.removeEventListener('click',burst as EventListener)}
  })
  return ()=>clean.forEach(fn=>fn())
 },[])
 return null
}
