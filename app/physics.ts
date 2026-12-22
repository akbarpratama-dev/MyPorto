import {Bodies, Body, Engine, Composite, Sleeping} from 'matter-js'

const step = 1000 / 60
const limit = (value:number, max:number) => Math.max(-max, Math.min(max, value))

export function mount(box:HTMLUListElement) {
  const nodes = Array.from(box.querySelectorAll('li'))
  const ceilingCategory = 2
  const engine = Engine.create({enableSleeping:true})
  engine.gravity.y = .56
  const items = new Map<HTMLLIElement, Body>()
  const lastNudge = new Map<Body, number>()
  let pending:HTMLLIElement[] = []
  let width = 0, height = 0, frame = 0, last = 0, elapsed = 0, nextDrop = 0
  let grab:{body:Body,id:number,x:number,y:number}|null = null
  let previous:{x:number,y:number,time:number}|null = null

  function reset() {
    width = box.clientWidth
    height = box.clientHeight
    grab = previous = null
    items.clear()
    lastNudge.clear()
    pending = nodes.slice()
    nextDrop = 0
    for (const node of nodes) node.style.removeProperty('transform')
    Composite.clear(engine.world,false)
    Engine.clear(engine)
    const wall = (x:number,y:number,w:number,h:number) => Bodies.rectangle(x,y,w,h,{isStatic:true})
    const ceiling = wall(width/2,-50,width,100)
    ceiling.collisionFilter.category = ceilingCategory
    Composite.add(engine.world,[
      wall(width/2,height+50,width,100),ceiling,
      wall(-50,height/2,100,height),wall(width+50,height/2,100,height)
    ])
  }

  function drop() {
    const index = Math.floor(Math.random()*pending.length)
    const node = pending[index]
    const w = node.offsetWidth, h = node.offsetHeight
    const margin = Math.hypot(w,h)/2
    const x = margin + Math.random()*(width-2*margin)
    for (const b of items.values()) {
      if (b.bounds.min.y < h+15 && b.bounds.min.x < x+margin && b.bounds.max.x > x-margin) return
    }
    pending.splice(index,1)
    // Enter through the top edge, then collide with the ceiling during throws.
    const options = {friction:.22,frictionAir:.011,restitution:.48,collisionFilter:{mask:1}}
    const body = w===h ? Bodies.circle(x,-h/2,w/2,options) :
      Bodies.rectangle(x,-h/2,w,h,{...options,chamfer:{radius:h*.46},angle:(Math.random()-.5)*.22})
    Body.setVelocity(body,{x:(Math.random()-.5)*2,y:5})
    Body.setAngularVelocity(body,(Math.random()-.5)*.052)
    items.set(node,body)
    Composite.add(engine.world,body)
  }

  function tick(now:number) {
    frame = requestAnimationFrame(tick)
    elapsed += Math.min(now-last,50)
    last = now
    while (elapsed >= step) {
      elapsed -= step
      nextDrop -= step
      if (pending.length && nextDrop <= 0) {
        const count = pending.length
        drop()
        nextDrop = pending.length === count ? step : 48 + Math.random()*34
      }
      if (grab) {
        const {body,x,y} = grab
        Sleeping.set(body,false)
        Body.setVelocity(body,{
          x:limit((x-body.position.x)*.38,19),
          y:limit((y-body.position.y)*.38,19)
        })
      }
      Engine.update(engine,step)
    }
    for (const [node,body] of items) {
      const {x,y} = body.position
      if (body.bounds.min.y>=0) body.collisionFilter.mask = 1 | ceilingCategory
      if (x<0 || x>width || y< -80 || y>height) {
        Body.setPosition(body,{x:width/2,y:height/2})
        Body.setVelocity(body,{x:0,y:0})
      }
      node.style.transform = 'translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+body.angle+'rad)'
    }
  }

  function move(e:PointerEvent) {
    const r = box.getBoundingClientRect()
    const x = e.clientX-r.left, y = e.clientY-r.top
    if (grab) {
      if (grab.id===e.pointerId) {grab.x=x;grab.y=y}
      return
    }
    if (e.pointerType!=='mouse' || e.buttons) return
    const time = e.timeStamp
    const from = previous
    previous = {x,y,time}
    if (!from || time-from.time>120) return
    const dx=x-from.x, dy=y-from.y
    const distance = Math.hypot(dx,dy)
    if (distance<.5) return
    const speed = Math.min(1,distance/Math.max(1,time-from.time))
    // Test the swept pointer segment against each rotated pill, including fast passes.
    for (const [node,b] of items) {
      if (time-(lastNudge.get(b)??-Infinity)<180) continue
      const t = Math.min(1,Math.max(0,((b.position.x-from.x)*dx+(b.position.y-from.y)*dy)/(distance*distance)))
      const ax = from.x+t*dx-b.position.x, ay = from.y+t*dy-b.position.y
      const cos = Math.cos(b.angle), sin = Math.sin(b.angle)
      const along = ax*cos+ay*sin
      const half = (node.offsetWidth-node.offsetHeight)/2
      if (Math.hypot(along-limit(along,half),ay*cos-ax*sin)>node.offsetHeight/2+6) continue
      lastNudge.set(b,time)
      Sleeping.set(b,false)
      Body.setVelocity(b,{x:limit(b.velocity.x+dx/distance*(1+speed*2.8),9),y:-2.35-speed*2.5})
      Body.setAngularVelocity(b,limit(-along*.0017,.11))
    }
  }
  function down(e:PointerEvent) {
    const body = items.get(e.target as HTMLLIElement)
    if (!body || grab || e.button!==0) return
    previous=null
    grab={body,id:e.pointerId,x:0,y:0}
    box.setPointerCapture(e.pointerId)
    move(e)
  }
  function launch(e:MouseEvent) {
    const body=items.get(e.target as HTMLLIElement)
    if (!body) return
    Sleeping.set(body,false)
    Body.setVelocity(body,{x:(Math.random()-.5)*9,y:-Math.sqrt(height*.24)})
    Body.setAngularVelocity(body,.16)
  }
  function end(e:PointerEvent) {
    if (grab?.id===e.pointerId) grab=null
    previous=null
  }
  const resize=new ResizeObserver(reset)
  reset()
  resize.observe(box)
  const visible=new IntersectionObserver(([entry])=>{
    if (!entry.isIntersecting) {
      cancelAnimationFrame(frame)
      frame=0
      previous=null
    } else if (!frame && entry.intersectionRatio>=.18) {
      last=performance.now()
      frame=requestAnimationFrame(tick)
    }
  },{threshold:[0,.18]})
  visible.observe(box)
  const listeners=new AbortController()
  const options={signal:listeners.signal}
  box.addEventListener('pointerdown',down,options)
  box.addEventListener('pointermove',move,options)
  box.addEventListener('lostpointercapture',end,options)
  box.addEventListener('pointerleave',end,options)
  box.addEventListener('dblclick',launch,options)
  return ()=>{
    cancelAnimationFrame(frame)
    resize.disconnect()
    visible.disconnect()
    listeners.abort()
    nodes.forEach(n=>n.style.removeProperty('transform'))
    Composite.clear(engine.world,false)
    Engine.clear(engine)
  }
}
