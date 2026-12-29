'use client'
import {useIndonesian} from './LanguageProvider'
import Arrow from './Arrow'
import {useLayoutEffect,useRef,type ReactNode} from 'react'
import {createPortal} from 'react-dom'
import './print-viewer.css'

type Props={origin:HTMLElement;front:ReactNode;back:ReactNode;label:string;portrait?:boolean;onDismiss:()=>void;controls?:ReactNode}
export default function PrintViewer({origin,front,back,label,portrait,onDismiss,controls}:Props){
  const id = useIndonesian()
 const modal=useRef<HTMLDialogElement>(null),shell=useRef<HTMLDivElement>(null),card=useRef<HTMLDivElement>(null),tape=useRef<HTMLSpanElement>(null)
 const angle=useRef(0),closing=useRef(false),drag=useRef<{x:number,angle:number}|null>(null)
 const flip=useRef<Animation|null>(null),flipTimer=useRef(0)
 const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
 function rotate(to:number,duration:number){
  const el=card.current!
  const current=getComputedStyle(el).transform
  flip.current?.cancel()
  el.style.transform='rotateY('+to+'deg)'
  angle.current=to
  if(!reduced()&&duration)flip.current=el.animate([{transform:current},{transform:el.style.transform}],{duration,easing:'cubic-bezier(.42,0,.2,1)'})
 }
 function originTransform(){
  const a=origin.getBoundingClientRect(),b=shell.current!.getBoundingClientRect()
  return 'translate('+(a.left+a.width/2-b.left-b.width/2)+'px,'+(a.top+a.height/2-b.top-b.height/2)+'px) scale('+a.width/b.width+','+a.height/b.height+') rotate(-2deg)'
 }
 useLayoutEffect(()=>{
  const dialog=modal.current!,el=shell.current!
  dialog.showModal()
  const from=originTransform()
  if(!reduced()){
   // Fade the backdrop in, peel the tape off the top, then float the card up to centre.
   dialog.classList.add('opening')
   requestAnimationFrame(()=>dialog.classList.remove('opening'))
   tape.current?.animate([{transform:'translate(-50%,0) rotate(-2deg)',opacity:1},{transform:'translate(-50%,-150%) rotate(-11deg)',opacity:0}],{duration:520,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'})
   el.animate([
    {transform:from,offset:0},
    {transform:from,offset:.26},
    {transform:'translateY(-22px) scale(1.05) rotate(-1.2deg)',offset:.74},
    {transform:'none'}
   ],{duration:1560,easing:'cubic-bezier(.33,0,.16,1)'})
   // Only flip to the written side after the tape is off and the card has settled centre.
   flipTimer.current=window.setTimeout(()=>rotate(180,1000),1500)
  }else rotate(180,0)
  return ()=>{clearTimeout(flipTimer.current);dialog.close();flip.current?.cancel()}
 },[origin])
 async function close(){
  if(closing.current)return
  closing.current=true
  const el=shell.current!,from=getComputedStyle(el).transform
  el.getAnimations().forEach(a=>a.cancel())
  const dest=originTransform()
  rotate(Math.round(angle.current/360)*360,850)
  if(!reduced()){
   const preview=origin.cloneNode(true) as HTMLElement
   preview.removeAttribute('id');preview.removeAttribute('aria-hidden');preview.inert=true
   const box=origin.getBoundingClientRect()
   Object.assign(preview.style,{position:'fixed',left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px',margin:'0',transform:'none',visibility:'visible',opacity:'0',pointerEvents:'none'})
   modal.current!.append(preview)
   preview.animate([{opacity:0,offset:0},{opacity:0,offset:.78},{opacity:1}],{duration:1480,fill:'forwards'})
   el.animate([{opacity:1,offset:0},{opacity:1,offset:.78},{opacity:0}],{duration:1480,fill:'forwards'})
   modal.current!.classList.add('returning')
   // Slide the tape back over the top as the card drops home.
   tape.current?.animate([{transform:'translate(-50%,-150%) rotate(-11deg)',opacity:0},{transform:'translate(-50%,0) rotate(-2deg)',opacity:1}],{duration:560,delay:820,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'})
   await el.animate([{transform:from},{transform:dest}],{duration:1480,easing:'cubic-bezier(.4,0,.28,1)',fill:'forwards'}).finished
  }
  onDismiss()
 }
 return createPortal(<dialog className={'print-viewer '+(portrait?'tall':'wide')} ref={modal} aria-label={label} data-lenis-prevent="" onCancel={e=>{e.preventDefault();void close()}} onClick={e=>{if(e.target===e.currentTarget)void close()}}>
  <div className="print-shell" ref={shell}><span className="print-tape" ref={tape} aria-hidden="true"/><div className="print-spin" ref={card} tabIndex={0} role="group" aria-label={label+'. Drag or use arrow keys to rotate.'}
   onKeyDown={e=>{if(!closing.current&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();rotate(angle.current+(e.key==='ArrowLeft'?-180:180),850)}}}
   onPointerDown={e=>{if(closing.current||e.button!==0)return
    const matrix=new DOMMatrix(getComputedStyle(e.currentTarget).transform)
    const current=Math.atan2(-matrix.m13,matrix.m11)*180/Math.PI
    rotate(current,0);drag.current={x:e.clientX,angle:current};e.currentTarget.setPointerCapture(e.pointerId)}}
   onPointerMove={e=>{if(drag.current)rotate(drag.current.angle+(e.clientX-drag.current.x)*230/e.currentTarget.clientWidth,0)}}
   onLostPointerCapture={()=>{if(drag.current){drag.current=null;rotate(Math.round(angle.current/180)*180,650)}}}>
   <div className="print-front">{front}</div><div className="print-back">{back}</div></div></div>
  <aside><span>{id ? "Geser ke samping untuk membalik" : "Drag sideways to turn"} <Arrow to="sideways"/></span>{controls}<button autoFocus onClick={close}>{id ? "Kembalikan ×" : "Put back ×"}</button></aside>
 </dialog>,document.body)
}
