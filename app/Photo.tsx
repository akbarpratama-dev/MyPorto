'use client'
import {useIndonesian} from './LanguageProvider'
import PrintViewer from './PrintViewer'
import {useEffect,useRef,useState, type PointerEvent} from 'react'

function Front(){
  const id = useIndonesian()
  return <figure><div className="portrait"><img src="/akbar.webp" width="814" height="1100" alt="Akbar Pratama" draggable={false}/></div><figcaption>{id ? "Yap, itu saya!" : "Yep, that’s me!"}</figcaption></figure>
}
export default function Photo(){
  const id = useIndonesian()
  const anchor=useRef<HTMLButtonElement>(null)
  const [open,setOpen]=useState(false)
  const [lift,pull]=useState([0,0])
  const start=useRef({x:0,y:0})
  useEffect(()=>{
    const album=anchor.current!.parentElement!
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0,shown=-1
    function update(){
      frame=0
      const top=album.getBoundingClientRect().top
      const progress=Math.max(0,Math.min(1,(innerHeight-top)/(innerHeight*.53)))
      const remaining=reduced.matches ? 0 : (1-progress)**2
      if(remaining===shown)return
      shown=remaining
      album.style.setProperty('--remaining',remaining.toFixed(4))
    }
    // Several scroll events can arrive in one frame. Draw once.
    function queue(){frame ||= requestAnimationFrame(update)}
    update()
    window.addEventListener('scroll',queue,{passive:true})
    window.addEventListener('resize',queue)
    reduced.addEventListener('change',queue)
    return ()=>{
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll',queue)
      window.removeEventListener('resize',queue)
      reduced.removeEventListener('change',queue)
    }
  },[])
  function begin(e:PointerEvent<HTMLButtonElement>){
    start.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)
  }
  function show(){setOpen(true)}
  return <div className="album">
    <div className="hint">{id ? "Psst… coba tarik foto saya!" : "Psst… pull my photo!"} <span>↴</span></div>
    <button ref={anchor} className="peel" aria-label={id?'Angkat foto saya':'Pick up my photo'} aria-haspopup="dialog"
      style={{transform:'translate('+lift[0]+'px,'+lift[1]+'px)',opacity:open?0:undefined}}
      onPointerDown={begin} onPointerMove={e=>{
        if(!e.currentTarget.hasPointerCapture(e.pointerId))return
        pull([e.clientX-start.current.x,e.clientY-start.current.y])
      }} onLostPointerCapture={()=>{pull([0,0])}}
      onPointerUp={show} onClick={show}><Front/></button>
    {open&&anchor.current&&<PrintViewer portrait origin={anchor.current} label={id?'Tentang Akbar':'About Akbar'} front={<Front/>} onDismiss={()=>setOpen(false)}
      back={<><strong>Muhammad Akbar Pratama Hantoro</strong><small>{id ? "Lahir di" : "Born in"}</small><p>Yogyakarta, Indonesia<br/>{id ? "22 Juli 2005" : "July 22, 2005"}</p><small>{id ? "Tinggal di" : "Living in"}</small><p>Sleman, Yogyakarta</p><i>Akbar ✧</i></>}/>}
  </div>
}
