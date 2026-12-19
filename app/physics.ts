import {Bodies,Body,Engine,Composite,Sleeping} from 'matter-js'

export function mount(box:HTMLUListElement){
  const nodes=Array.from(box.querySelectorAll('li'))
  const engine=Engine.create({enableSleeping:true})
  engine.gravity.y=0.75
  let bodies:Body[]=[]
  let width=0,height=0,raf=0,last=0,started=false
  let grab:{index:number,id:number,x:number,y:number}|null=null
  function draw(){
    bodies.forEach(({position:{x,y},angle},i)=>{
      nodes[i].style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) rotate('+angle+'rad)'
    })
  }
  function reset(){
    width=box.clientWidth
    height=box.clientHeight
    grab=null
    Composite.clear(engine.world,false)
    Engine.clear(engine)
    const wall=(x:number,y:number,w:number,h:number)=>Bodies.rectangle(x,y,w,h,{isStatic:true})
    let x=6,y=6,row=0
    bodies=nodes.map(node=>{
      const w=node.offsetWidth,h=node.offsetHeight
      if(x+w>width-4){x=6;y+=row+5;row=0}
      const body=Bodies.rectangle(x+w/2,y+h/2,w,h,{
        chamfer:{radius:h*.42},angle:(Math.random()-.5)*.12,
        friction:.25,frictionAir:.012,restitution:.5
      })
      x+=w+7
      row=Math.max(row,h)
      return body
    })
    Composite.add(engine.world,[...bodies,wall(width/2,height+50,width,100),
      wall(width/2,-50,width,100),wall(-50,height/2,100,height),wall(width+50,height/2,100,height)])
    draw()
  }
  function tick(now:number){
    raf=requestAnimationFrame(tick)
    if(now-last<14) return
    last=now
    if(grab){
      const b=bodies[grab.index]
      Sleeping.set(b,false)
      const clamp=(v:number)=>Math.max(-17,Math.min(17,v*.42))
      Body.setVelocity(b,{x:clamp(grab.x-b.position.x),y:clamp(grab.y-b.position.y)})
    }
    Engine.update(engine,1000/60)
    for(const b of bodies){
      const {x,y}=b.position
      if(x<0||x>width||y<0||y>height){
        Body.setPosition(b,{x:width/2,y:42})
        Body.setVelocity(b,{x:0,y:0})
      }
    }
    draw()
  }
  function move(e:PointerEvent){
    if(!grab||grab.id!==e.pointerId)return
    const r=box.getBoundingClientRect()
    grab.x=Math.max(20,Math.min(width-20,e.clientX-r.left))
    grab.y=Math.max(20,Math.min(height-20,e.clientY-r.top))
  }
  function down(e:PointerEvent){
    const index=nodes.indexOf(e.target as HTMLLIElement)
    if(index<0||grab||e.button!==0)return
    grab={index,id:e.pointerId,x:0,y:0}
    box.setPointerCapture(e.pointerId)
    move(e)
  }
  function end(e:PointerEvent){
    if(grab?.id===e.pointerId)grab=null
  }
  const resize=new ResizeObserver(reset)
  reset()
  resize.observe(box)
  const visible=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting){cancelAnimationFrame(raf);raf=0;return}
    if(entry.boundingClientRect.top<=innerHeight*.8+1)started=true
    if(started&&!raf)raf=requestAnimationFrame(tick)
  },{threshold:Array.from({length:101},(_,i)=>i/100)})
  visible.observe(box)
  box.addEventListener('pointerdown',down)
  box.addEventListener('pointermove',move)
  box.addEventListener('lostpointercapture',end)
  return ()=>{
    cancelAnimationFrame(raf)
    resize.disconnect()
    visible.disconnect()
    box.removeEventListener('pointerdown',down)
    box.removeEventListener('pointermove',move)
    box.removeEventListener('lostpointercapture',end)
    nodes.forEach(n=>n.style.removeProperty('transform'))
    Composite.clear(engine.world,false)
    Engine.clear(engine)
  }
}
