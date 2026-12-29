'use client'
import Arrow from './Arrow'
import {useEffect,useState} from 'react'
import ContributionSkyline,{type ContributionDay} from '../components/ui/contribution-skyline'

// Jingga muda ke cokelat, mengikuti --accent dan --rust
const palette=['#ffca98','#ff9849','#ef6911','#ad4005']

export default function Activity(){
  const [days,setDays]=useState<ContributionDay[]>([])
  const [failed,fail]=useState(false)
  useEffect(()=>{
    const abort=new AbortController()
    fetch('/api/activity',{signal:abort.signal}).then(r=>{
      if(!r.ok)throw Error()
      return r.json()
    }).then(setDays).catch(()=>{if(!abort.signal.aborted)fail(true)})
    return ()=>abort.abort()
  },[])
  return <section className="chapter activity" id="activity" tabIndex={-1}>
    <h2>My coding trail</h2>
    <div className="skyline">
      {days.length
        // Tanpa data, komponennya mengarang setahun contoh, jadi hanya dipasang setelah data asli ada
        ?<ContributionSkyline data={days} palette={palette}/>
        :<div className="calendar">{failed?'Calendar unavailable':'Loading contributions…'}</div>}
      <a className="link" href="https://github.com/akbarpratama-dev">Visit GitHub <Arrow/></a>
    </div>
  </section>
}
