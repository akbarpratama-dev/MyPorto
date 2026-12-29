'use client'
import {useIndonesian} from './LanguageProvider'
import Bird from './Bird'
import {useEffect,useRef,useState} from 'react'
import {skills} from './skills'

export default function Toolbox(){
  const id = useIndonesian()
  const box=useRef<HTMLUListElement>(null)
  const [play,setPlay]=useState(false)
  useEffect(()=>{
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>setPlay(!motion.matches)
    change()
    motion.addEventListener('change',change)
    return ()=>motion.removeEventListener('change',change)
  },[])
  useEffect(()=>{
    if(!play) return
    let disposed=false
    let stop:()=>void
    Promise.all([import('./physics'),document.fonts.ready]).then(([physics])=>{
      if(!disposed) stop=physics.mount(box.current!)
    }).catch(()=>{if(!disposed)setPlay(false)})
    return ()=>{disposed=true;stop?.()}
  },[play])

  return <section id="skills" tabIndex={-1}>
    <h2>{id ? "Isi kotak perkakas saya" : "What’s in my toolbox"}</h2>
    <div className="tools-bar">
      <p>{id ? (play?"Seret, lempar, atau klik dua kali. Silakan berantakin!":"Beberapa alat dan teknologi yang biasa saya gunakan.") : play?'Drag, toss, or double-click. Go ahead, make a mess!':'Some of the tools and technologies I usually use.'}</p>
      <button className="link" aria-controls="skills-list" onClick={()=>setPlay(!play)}>
        {id ? (play?'Mode daftar':'Mode bermain') : play?'List mode':'Play mode'}
      </button>
    </div>
    <ul ref={box} id="skills-list" className={play?'arena':'inventory'}>
      {skills.map(skill=><li key={skill} className={skill.length===3 ? 'round-skill' : undefined}>{skill}</li>)}
    </ul>
    <Bird/>
  </section>
}
