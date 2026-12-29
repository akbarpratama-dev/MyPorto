'use client'
import {useIndonesian} from './LanguageProvider'
import {useTransition} from 'react'
import {changeLanguage} from './changeLanguage'
import Arrow from './Arrow'
import {Travel} from './ProjectTransition'
import {useContext, useEffect, useRef, type MouseEvent} from 'react'

function scrollToSection(section: HTMLElement) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  section.focus({preventScroll: true})
  section.scrollIntoView({behavior: reducedMotion ? 'instant' : 'smooth', block: 'start'})
}

export default function Nav({detail = false, index = false} = {}) {
  const id = useIndonesian()
  const [pending,startTransition] = useTransition()
  const labels = id ? ['Beranda','Tentang','Proyek','Perjalanan','Keahlian','Perkakas','Aktivitas','Kontak'] : null
  const travel = useContext(Travel)
  const panel = useRef<HTMLDivElement>(null)
  const items = ['Home','About','Projects','Journey','Capabilities','Skills','Activity','Contact']
  useEffect(() => {
    function restoreSection() {
      const section = document.getElementById(location.hash.slice(1) || 'home')
      if (section) scrollToSection(section)
    }
    window.addEventListener('popstate', restoreSection)
    return () => window.removeEventListener('popstate', restoreSection)
  }, [])

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return

    const hash = event.currentTarget.hash
    if (detail) {
      event.preventDefault()
      panel.current?.hidePopover()
      travel('/'+hash, (labels ?? items)[items.findIndex(item=>item.toLowerCase()===hash.slice(1))] ?? 'Home')
      return
    }
    const section = document.getElementById(hash.slice(1))
    if (!section) return

    event.preventDefault()
    panel.current?.hidePopover()
    if (location.hash !== hash) history.pushState(null, '', hash)
    scrollToSection(section)
  }

  const shortcut = <a href={index ? '/#home' : '/#projects'} className="contact" onClick={navigate}>{id ? (index ? 'Ke beranda' : detail ? 'Kembali ke proyek' : 'Jelajahi karya saya') : index ? 'Back to home' : detail ? 'Back to projects' : 'Explore my work'}</a>
  return <header>
    <a className="brand" href="/#home" onClick={navigate}><i aria-hidden="true"/>Akbar Pratama</a>
    {shortcut}
    <div className="nav-actions">
    <div className="languages" role="group" aria-label={id?'Bahasa':'Language'} aria-busy={pending}>
      {(['en','id'] as const).map(lang=>{
        const selected = (lang==='id')===id
        return <button type="button" key={lang} lang={lang} aria-label={lang==='id'?'Bahasa Indonesia':'English'}
          aria-pressed={selected} disabled={pending}
          onClick={()=>{if(!selected) startTransition(()=>changeLanguage(lang))}}>{lang.toUpperCase()}</button>
      })}
    </div>
    <button type="button" popoverTarget="menu" className="menu" aria-label={id?'Buka atau tutup navigasi':'Toggle navigation'}>
      <span className="closed">Menu</span><span className="opened">{id ? "Tutup" : "Close"}</span><i aria-hidden="true"/>
    </button>
    </div>
    <div popover="auto" ref={panel} id="menu">
      <nav aria-label={id?'Utama':'Main'}>{items.map((item,i)=>
        <a key={item} href={'/#'+item.toLowerCase()} onClick={navigate}>{labels?.[i] ?? item}<span aria-hidden="true"><Arrow/></span></a>
      )}</nav>
      {shortcut}
    </div>
  </header>
}
