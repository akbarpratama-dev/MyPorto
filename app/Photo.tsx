'use client'
import PrintViewer from './PrintViewer'
import {useRef,useState, type PointerEvent} from 'react'

function Front(){
  return <figure><div className="portrait"><img src="/akbar.webp" width="814" height="1100" alt="Akbar Pratama" draggable={false}/></div><figcaption>That’s me!</figcaption></figure>
}
export default function Photo(){
  const anchor=useRef<HTMLButtonElement>(null)
  const [open,setOpen]=useState(false)
  const [lift,pull]=useState([0,0])
  const start=useRef({x:0,y:0})
  function begin(e:PointerEvent<HTMLButtonElement>){
    start.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId)
  }
  function show(){setOpen(true)}
  return <div className="album">
    <div className="hint">Pull my photo for more <span>↴</span></div>
    <button ref={anchor} className="peel" aria-label="Pick up my photo" aria-haspopup="dialog"
      style={{transform:'translate('+lift[0]+'px,'+lift[1]+'px)',opacity:open?0:1}}
      onPointerDown={begin} onPointerMove={e=>{
        if(!e.currentTarget.hasPointerCapture(e.pointerId))return
        pull([e.clientX-start.current.x,e.clientY-start.current.y])
      }} onLostPointerCapture={()=>{pull([0,0])}}
      onPointerUp={show} onClick={show}><Front/></button>
    {open&&anchor.current&&<PrintViewer portrait origin={anchor.current} label="About Akbar" front={<Front/>} onDismiss={()=>setOpen(false)}
      back={<><strong>Muhammad Akbar Pratama Hantoro</strong><small>Born in</small><p>Yogyakarta, Indonesia<br/>July 22, 2005</p><small>Now living in</small><p>Sleman, Yogyakarta</p><i>Akbar ✧</i></>}/>}
  </div>
}
