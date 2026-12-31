'use client'

import {useRef, type PointerEvent} from 'react'
import {useIndonesian} from './LanguageProvider'
import './press.css'

const article = 'https://smpitabyfds.sch.id/akbar-pratama-menangkan-2-challenge-bergengsi-di-masa-pandemi/'
const photo = '/journey/dicoding-press.jpg'

export default function PressClip(){
  const id = useIndonesian()
  const modal = useRef<HTMLDialogElement>(null)
  const drag = useRef<{x:number,y:number,pointer:number,moved:boolean}|null>(null)
  const skipClick = useRef(false)
  const label = id ? 'Liputan sekolah' : 'In the press'
  const date = id ? '22 Oktober 2020' : 'October 22, 2020'

  function start(e:PointerEvent<HTMLButtonElement>){
    if(!e.isPrimary || e.button!==0)return
    skipClick.current=false
    drag.current={x:e.clientX,y:e.clientY,pointer:e.pointerId,moved:false}
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e:PointerEvent<HTMLButtonElement>){
    const d=drag.current
    if(!d || d.pointer!==e.pointerId)return
    const x=e.clientX-d.x,y=e.clientY-d.y
    if(!d.moved && Math.hypot(x,y)<6)return
    d.moved=true
    const paper=e.currentTarget
    paper.classList.add('pulled')
    paper.style.translate=x+'px '+y+'px'
  }
  function release(e:PointerEvent<HTMLButtonElement>){
    const d=drag.current
    if(!d || d.pointer!==e.pointerId)return
    skipClick.current=d.moved
    drag.current=null
    e.currentTarget.classList.remove('pulled')
    e.currentTarget.style.translate=''
  }
  return <>
    <div className="press-hint" aria-hidden="true">
      {id?'Tarik korannya!':'Pull the paper!'}
      <svg viewBox="0 0 52 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 36Q37 38 44 5M34 13 44 4 49 17"/>
      </svg>
    </div>
    <button type="button" className="press-slip" aria-label={label+' · '+date} aria-haspopup="dialog"
      onPointerDown={start} onPointerMove={move} onPointerUp={release}
      onPointerCancel={release} onLostPointerCapture={release}
      onClick={e=>{
        if(e.detail && skipClick.current)return
        modal.current?.showModal()
      }}>
      <b>{label}</b>
      <img src={photo} draggable={false} alt=""/>
      <span>22.10.2020</span>
      <strong>{id?'Baca':'Read'} ↗</strong>
    </button>
    <dialog ref={modal} className="press-dialog" data-lenis-prevent="" aria-label={label}
      onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
      <button className="press-close" onClick={()=>modal.current?.close()}>{id?'Kembalikan':'Put back'} ×</button>
      <div className="press-page">
        <div className="press-masthead">{label}</div>
        <div className="press-byline">SMPIT Abu Bakar FDS · {date}</div>
        <h3 lang="id">Akbar Pratama Menangkan 2 Challenge Bergengsi di Masa Pandemi</h3>
        <img src={photo} alt={id?'Foto liputan sekolah tentang kemenangan Akbar di kompetisi filter AR':'School photo from the article on Akbar’s AR filter wins'}/>
        <p>{id?<>Saat kelas 9 SMP, saya menggunakan Spark AR untuk membuat game berbasis augmented reality (AR) dalam bentuk filter Instagram untuk kompetisi #MakanTanpaSisa dari Bank DBS Indonesia dan Dicoding. Di antara <mark>996 karya</mark> dari seluruh Indonesia, saya memenangkan dua tantangan.</>:<>In ninth grade, I used Spark AR to build an augmented reality game that people could play through an Instagram filter for the #MakanTanpaSisa competition by Bank DBS Indonesia and Dicoding. I won two challenges in a competition that drew <mark>996 entries</mark> from across Indonesia.</>}</p>
        <a href={article} target="_blank" rel="noopener noreferrer">{id?'Baca artikel asli':'Read original article (ID)'} ↗</a>
      </div>
    </dialog>
  </>
}
