'use client'
import {useEffect,useRef,useState} from 'react'

type Day={date:string,count:number}
const dateLabel=(date:string)=>new Date(date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
export default function Activity(){
  const [days,setDays]=useState<Day[]>([])
  const [failed,fail]=useState(false)
  const [active,select]=useState(364)
  const scroll=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    const abort=new AbortController()
    fetch('/api/activity',{signal:abort.signal}).then(r=>{
      if(!r.ok)throw Error()
      return r.json()
    }).then(setDays).catch(()=>{if(!abort.signal.aborted)fail(true)})
    return ()=>abort.abort()
  },[])
  useEffect(()=>{
    if(scroll.current)scroll.current.scrollLeft=scroll.current.scrollWidth
  },[days])
  const day=days[active]
  const max=Math.max(1,...days.map(d=>d.count))
  const shift=days.length?new Date(days[0].date).getUTCDay():0
  return <section className="chapter activity" id="activity" tabIndex={-1}>
    <h2>GitHub activity</h2>
    <div className="calendar">
      <div className="cal-row"><strong>{day?days.reduce((n,d)=>n+d.count,0)+' contributions in the past year':failed?'Calendar unavailable':'Loading contributions…'}</strong>
        <a className="link" href="https://github.com/akbarpratama-dev">View GitHub ↗</a></div>
      {day&&<>
        <div className="scroll-cal" ref={scroll}>
          <div className="heat">
            {days.map(({date,count},i)=>{
              const col=Math.floor((i+shift)/7)+1,row=(i+shift)%7+2
              const text=count+' contribution'+(count===1?'':'s')+' on '+dateLabel(date)
              return <div key={date} style={{gridColumn:col,gridRow:row}}>
                {date.endsWith('-01')&&col<52&&<small style={{gridColumn:col,gridRow:1}}>{dateLabel(date).slice(0,3)}</small>}
                <button aria-label={text} tabIndex={i===active?0:-1} data-level={count?Math.ceil(4*Math.sqrt(count/max)):0}
                  onPointerEnter={()=>select(i)} onFocus={()=>select(i)} onClick={()=>select(i)}
                  onKeyDown={e=>{
                    const delta:Record<string,number>={ArrowUp:-1,ArrowDown:1,ArrowLeft:-7,ArrowRight:7,Home:-365,End:365}
                    if(!(e.key in delta))return
                    e.preventDefault()
                    const next=Math.max(0,Math.min(364,i+delta[e.key]))
                    scroll.current?.querySelectorAll('button')[next]?.focus({preventScroll:true})
                    scroll.current?.querySelectorAll('button')[next]?.scrollIntoView({block:'nearest',inline:'nearest'})
                  }}/>
              </div>
            })}
          </div>
        </div>
        <div className="cal-row"><output>{dateLabel(day.date)} · {day.count} contribution{day.count===1?'':'s'}</output>
          <div className="legend">Less {[0,1,2,3,4].map(i=><i key={i} data-level={i}/>)} More</div></div>
      </>}
    </div>
  </section>
}
