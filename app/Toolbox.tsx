'use client'
import Bird from './Bird'
import {useEffect,useRef,useState} from 'react'
import {skills} from './skills'

export default function Toolbox(){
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
    <h2>My toolbox</h2>
    <div className="tools-bar">
      <p>{play?'Drag, toss, or double-click a skill.':'Tools and technologies I work with.'}</p>
      <button className="link" aria-controls="skills-list" onClick={()=>setPlay(!play)}>
        {play?'Show list':'Show playground'}
      </button>
    </div>
    <ul ref={box} id="skills-list" className={play?'arena':'inventory'}>
      {skills.map(skill=><li key={skill} className={skill.length===3 ? 'round-skill' : undefined}>{skill}</li>)}
    </ul>
    <Bird/>
  </section>
}
