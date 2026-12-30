type Point = {
  x:number, y:number, dx:number, dy:number, vx:number, vy:number,
  visibility:number, seed:number, u:number, v:number, flyX:number, flyY:number, flutter:number
}
const unit = (v:number) => Math.max(0,Math.min(1,v))
const smooth = (v:number) => {const t=unit(v);return t*t*(3-2*t)}
const mix = (a:number,b:number,t:number) => Math.round(a+(b-a)*t)

export function mountParticles(title:HTMLElement) {
  const ink=title.querySelector<HTMLElement>('.hero-ink')
  const words=title.querySelector<HTMLElement>(ink ? '.hero-dots' : 'span')!
  const disabled=matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)')
  const ring=document.createElement('i')
  ring.className='type-ring'
  ring.textContent=document.documentElement.lang==='id'?'KLIK':'CLICK'
  ring.setAttribute('aria-hidden','true')
  function layer(source:HTMLElement){
    const canvas=document.createElement('canvas')
    canvas.className='particle-field'
    canvas.setAttribute('aria-hidden','true')
    title.append(canvas)
    return {source,canvas,ctx:canvas.getContext('2d')!,points:[] as Point[],bounds:[] as DOMRect[],colors:[] as number[],calm:false,blank:false}
  }
  const upper=ink ? layer(ink) : null, lower=layer(words)
  const layers=upper ? [upper,lower] : [lower]
  title.append(ring)
  let w=0,h=0,step=3,radius=96,frame=0,last=0,start=0,burst=-Infinity
  let x=-999,y=-999,lens=0,over=false,travel=0,disposed=false
  const pad=90
  let horizontal=0, windX=0, windY=0
  const palette=Array.from({length:64},(_,i)=>{
    const a=unit(i/16),heat=unit((i-16)/47)
    return 'rgb('+mix(48,255,a)+','+mix(mix(40,137,a),73,heat)+','+mix(mix(32,12,a),61,heat)+')'
  })

  // Sample the actual laid-out glyph positions, including responsive line breaks.
  function sample(group:typeof lower){
    const {canvas,source}=group
    canvas.width=w+horizontal*2
    canvas.height=h+pad*2
    const mask=document.createElement('canvas')
    mask.width=w;mask.height=h
    const ctx=mask.getContext('2d')!
    const box=title.getBoundingClientRect()
    const walker=document.createTreeWalker(source,NodeFilter.SHOW_TEXT)
    const range=document.createRange()
    group.bounds=[]
    group.points=[]
    group.colors=[]
    group.calm=group.blank=false
    for(let node=walker.nextNode();node;node=walker.nextNode()){
      const text=node.textContent!
      const css=getComputedStyle(node.parentElement!)
      ctx.font=css.fontWeight+' '+css.fontSize+' '+css.fontFamily
      range.selectNodeContents(node)
      for(const r of Array.from(range.getClientRects())){
        if(r.width>1)group.bounds.push(new DOMRect(r.x-box.x,r.y-box.y,r.width,r.height))
      }
      for(let i=0;i<text.length;i++){
        if(!text[i].trim())continue
        range.setStart(node,i);range.setEnd(node,i+1)
        const r=range.getBoundingClientRect(),m=ctx.measureText(text[i])
        ctx.fillText(text[i],r.left-box.left,r.top-box.top+(r.height+m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2)
      }
    }
    const pixels=ctx.getImageData(0,0,w,h).data
    for(let j=0;j<h;j+=step)for(let i=0;i<w;i+=step){
      const k=(j*w+i)*4
      if(pixels[k+3]>105)group.points.push({x:i,y:j,dx:0,dy:0,vx:0,vy:0,visibility:0,seed:Math.random(),u:Math.random()*2-1,v:Math.random()*2-1,flyX:0,flyY:0,flutter:Math.random()*Math.PI*2})
    }
  }
  function measure(){
    if(disposed||disabled.matches)return
    const r=title.getBoundingClientRect()
    w=Math.round(r.width);h=Math.round(r.height)
    if(!w||!h)return
    horizontal=Math.round(w*.04)
    step=w<700 ? 2 : ink ? 3 : 2
    radius=Math.min(106,Math.max(48,w*.095))
    // Measure the final glyph positions even during the CSS entrance.
    if(ink&&upper){
      ink.style.setProperty('transform','none','important')
      sample(upper)
      ink.style.removeProperty('transform')
    }
    sample(lower)
    if(!start)start=performance.now()
    title.classList.add('hero-ready')
    wake()
  }
  let drawnSweep=-1
  function sweep(){
    return ink ? unit(window.scrollY / (title.offsetTop + title.offsetHeight*.47)) : 1
  }
  function accentAt(p:Point,scroll:number,word:DOMRect){
    return smooth((scroll*1.12-(p.x-word.x)/word.width)/.12)
  }
  function restingColor(p:Point,scroll:number,word:DOMRect){
    return Math.floor((ink ? accentAt(p,scroll,word) : 1)*16)
  }
  function render(now:number){
    frame=0
    const dt=Math.max(.1,Math.min(2,(now-last)/16.67))
    last=now
    const age=(now-start)/1000, elapsed=(now-burst)/1000
    // Absolute time keeps the outward flight and return consistent across refresh rates.
    const explosion=1-smooth((elapsed-.92)/.42)
    const flight=(1-Math.pow(1-unit((elapsed-.036)/.35),2.4))*(1-smooth((elapsed-.51)/.72))
    lens+=((over?1:0)-lens)*(1-Math.pow(.71,dt))
    if(!over&&lens<.002)lens=0
    const size=lens*radius
    if(ink){
      ink.style.maskImage=size<1?'none':'radial-gradient(circle at '+x+'px '+y+'px, transparent '+size*.48+'px, black '+size+'px)'
      ink.style.setProperty('--solid',String(1-explosion))
    }
    // Sweep the accent through the word as the heading crosses the viewport.
    const scroll = drawnSweep = sweep()
    const word = lower.bounds[0]
    let moving=false
    for(const group of layers){
      const solid=group===upper,ctx=group.ctx
      const dot=step*(solid ? .7 : ink ? .61 : .68)
      const still=!size&&!explosion&&travel<=.002&&!(ink&&age<3.5)
      if(solid&&still&&group.blank)continue
      // Every dot rests on its glyph: only the ones the sweep has reached need new ink.
      if(!solid&&still&&group.calm){
        ctx.globalAlpha=1
        group.points.forEach((p,i)=>{
          const color=restingColor(p,scroll,word)
          if(color===group.colors[i])return
          group.colors[i]=color
          ctx.clearRect(p.x+horizontal,p.y+pad,step,step)
          ctx.fillStyle=palette[color]
          ctx.fillRect(p.x+horizontal,p.y+pad,dot,dot)
        })
        continue
      }
      ctx.clearRect(0,0,w+2*horizontal,h+2*pad)
      let settled=still
      if(!solid)group.colors=[]
      for(const p of group.points){
        if(solid && !explosion && !size && !p.visibility && !p.vx && !p.vy)continue
        if(solid)settled=false
        const rx=p.x-x,ry=p.y-y
        const d=Math.sqrt(rx*rx+ry*ry)
        const reveal=size>1?smooth((size-d)/(.52*size)):0
        // Keep displaced dots visible until they converge on their glyph.
        if(solid){
          const decay=Math.pow(.82+.05*p.seed,dt)
          p.visibility=Math.max(reveal,p.visibility*decay)
          if(p.visibility<.005)p.visibility=0
          if(p.visibility>reveal+.005)moving=true
        }
        const alpha=solid?Math.max(explosion,p.visibility):1
        // A passing pointer carries dots along and across its path. Vary the
        // return spring and drift per dot so they never pile up on a hard rim.
        const reach=size*(solid ? .86 : 1.14)
        const weight=reach>0?smooth(1-d/reach):0
        const force=weight*travel*(solid ? 1.2 : 2.95)*(.65+.85*p.seed)
        const displacement=Math.hypot(rx+p.dx,ry+p.dy)
        const pressure=travel*Math.max(0,1-displacement/(radius*(.78+.4*p.seed)))
        const outward=pressure*(solid ? 2.8 : 5.4)/Math.max(1,displacement)
        // Preserve the order of adjacent dots as they settle around the cursor.
        const gap=solid ? Math.min(36,size*.38) : 0
        const repel=solid ? gap*weight*.041/Math.max(1,d) : 0
        const spring=solid ? .041 : .009+.013*p.seed
        const damp=Math.pow(solid ? .76 : .82+.07*p.seed,dt)
        const fx=rx*repel+(rx+p.dx)*outward+force*(windX*.72+p.u*.86)
        const fy=ry*repel+(ry+p.dy)*outward+force*(windY*.72+p.v*.86)
        p.vx=(p.vx+(fx-p.dx*spring)*dt)*damp
        p.vy=(p.vy+(fy-p.dy*spring)*dt)*damp
        p.dx+=p.vx*dt;p.dy+=p.vy*dt
        const speed=Math.abs(p.vx)+Math.abs(p.vy)
        if(speed>.02 || (!weight && Math.abs(p.dx)+Math.abs(p.dy)>.14))moving=true
        else if(!weight)p.dx=p.dy=p.vx=p.vy=0
        if(p.dx||p.dy||p.vx||p.vy)settled=false
        if(alpha<.005)continue
        let ax=p.x+p.dx,ay=p.y+p.dy
        let opacity=alpha
        if(solid&&explosion){
          const drift=flight*Math.sin(p.flutter+elapsed*3)
          ax+=p.flyX*flight+drift*w*.04
          ay+=p.flyY*flight+drift*radius*.44
        }
        if(!solid&&ink&&age<3.5){
          const t=unit((age-.035-p.seed*.22)/(2.28+.48*p.seed))
          const spread=Math.pow(1-t,3.6)
          opacity*=smooth(t*5.8)
          ax+=spread*(p.u*w*.26+(w/2-p.x)*.38)+p.v*12*Math.sin(t*8)*spread
          ay+=spread*(h-p.y+p.v*h*.22)
        }
        const heat=solid&&explosion ? Math.max(speed,8+flight*3) : speed
        const accent = solid || !ink ? 1 : accentAt(p,scroll,word)
        const color=Math.min(63,Math.floor(heat*5+accent*16))
        if(!solid)group.colors.push(color)
        ctx.fillStyle=palette[color]
        ctx.globalAlpha=opacity
        ctx.fillRect(ax+horizontal,ay+pad,dot,dot)
      }
      if(solid)group.blank=settled
      else group.calm=settled&&group.colors.length===group.points.length
    }
    travel*=Math.pow(.62,dt)
    if((ink&&age<3.5)||elapsed<1.4||moving||travel>.002||Math.abs(lens-Number(over))>.002)wake()
  }
  function wake(){
    if(!frame&&!disabled.matches&&!disposed){
      if(performance.now()-last>70)last=performance.now()-8
      frame=requestAnimationFrame(render)
    }
  }
  function locate(e:MouseEvent){
    const r=title.getBoundingClientRect()
    const px=e.clientX-r.left,py=e.clientY-r.top
    const group=ink&&upper&&py<ink.offsetHeight?upper:lower
    if(group.bounds.some(b=>px>=b.left&&px<=b.right&&py>=b.top&&py<=b.bottom))return {px,py,group}
  }
  function leave(){over=false;ring.style.display='none';wake()}
  function move(e:PointerEvent){
    if(disabled.matches||e.pointerType==='touch')return
    const hit=locate(e)
    if(!hit)return leave()
    const dx=hit.px-x,dy=hit.py-y
    const length=Math.hypot(dx,dy)||1
    windX=over?dx/length:0
    windY=over?dy/length:0
    travel=Math.max(travel,over?unit(length/14):.55)
    x=hit.px;y=hit.py;over=true
    Object.assign(ring.style,{display:'grid',left:x+'px',top:y+'px'})
    wake()
  }
  function click(e:MouseEvent){
    if(disabled.matches||window.getSelection()?.toString())return
    const hit=locate(e)
    if(!hit)return
    if(upper){
      burst=performance.now()
      for(const p of upper.points){
        const angle=Math.atan2((p.y-hit.py)*.64,p.x-hit.px)+p.u*.66
        const distance=w*(.2+.55*p.seed)
        p.flyX=distance*Math.cos(angle)
        p.flyY=distance*Math.sin(angle)*.47
      }
    }
    if(hit.group===lower){
      for(const p of lower.points){
        const a=p.x-hit.px,b=p.y-hit.py
        const influence=1-smooth(Math.hypot(a,b)/(radius*1.28))
        const speed=radius*influence*(.055+.23*p.seed)
        const angle=Math.atan2(b*.86,a)+p.v*1.35
        p.vx+=Math.cos(angle)*speed
        p.vy+=Math.sin(angle)*speed
      }
    }
    wake()
  }
  function reset(){
    cancelAnimationFrame(frame);frame=0
    title.classList.remove('hero-ready')
    ink?.style.removeProperty('mask-image');ink?.style.removeProperty('--solid')
    ring.style.display='none';over=false;lens=0
    for(const group of layers)group.canvas.width=0
    measure()
  }
  const observer=new ResizeObserver(measure)
  document.fonts.ready.then(()=>{if(!disposed)observer.observe(title)})
  function onScroll(){
    // The text slides out from under a still pointer, so its effect ends here.
    if(over)leave()
    if(sweep()!==drawnSweep)wake()
  }
  if(ink)window.addEventListener('scroll',onScroll,{passive:true})
  title.addEventListener('pointermove',move)
  title.addEventListener('pointerleave',leave)
  title.addEventListener('click',click)
  disabled.addEventListener('change',reset)
  return ()=>{
    disposed=true;observer.disconnect();reset()
    window.removeEventListener('scroll',onScroll)
    title.removeEventListener('pointermove',move)
    title.removeEventListener('pointerleave',leave)
    title.removeEventListener('click',click)
    disabled.removeEventListener('change',reset)
    upper?.canvas.remove();lower.canvas.remove();ring.remove()
  }
}
