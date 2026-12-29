'use client'
import {useIndonesian} from './LanguageProvider'
import Arrow from './Arrow'
import {useEffect,useState} from 'react'
import ContributionSkyline,{type ContributionDay} from '../components/ui/contribution-skyline'

// Jingga muda ke cokelat, mengikuti --accent dan --rust
const palette=['#ffca98','#ff9849','#ef6911','#ad4005']

export default function Activity(){
  const id = useIndonesian()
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
    <h2>{id ? "Jejak ngoding saya" : "My coding trail"}</h2>
    <div className="skyline">
      {days.length
        // Tanpa data, komponennya mengarang setahun contoh, jadi hanya dipasang setelah data asli ada
        ?<ContributionSkyline locale={id?'id-ID':'en-US'} unit={id?'kontribusi':undefined} unitPlural={id?'kontribusi':undefined} data={days} palette={palette}/>
        :<div className="calendar">{id ? (failed?'Kalender tidak tersedia':'Memuat kontribusi…') : failed?'Calendar unavailable':'Loading contributions…'}</div>}
      <a className="link" href="https://github.com/akbarpratama-dev">{id ? "Kunjungi GitHub" : "Visit GitHub"} <Arrow/></a>
    </div>
  </section>
}
