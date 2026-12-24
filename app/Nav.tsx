'use client'
import Arrow from './Arrow'
import {Travel} from './ProjectTransition'
import {useContext, useEffect, useRef, type MouseEvent} from 'react'

function scrollToSection(section: HTMLElement) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  section.focus({preventScroll: true})
  section.scrollIntoView({behavior: reducedMotion ? 'instant' : 'smooth', block: 'start'})
}

export default function Nav({detail = false, index = false} = {}) {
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
      travel('/'+hash, items.find(item=>item.toLowerCase()===hash.slice(1)) || 'Home')
      return
    }
    const section = document.getElementById(hash.slice(1))
    if (!section) return

    event.preventDefault()
    panel.current?.hidePopover()
    if (location.hash !== hash) history.pushState(null, '', hash)
    scrollToSection(section)
  }

  return <header>
    <a className="brand" href="/#home" onClick={navigate}><i aria-hidden="true"/>Akbar Pratama</a>
    <a href={index ? '/#home' : '/#projects'} className="contact" onClick={navigate}>{index ? 'Back to home' : detail ? 'Back to projects' : 'View my projects'}</a>
    <button type="button" popoverTarget="menu" className="menu" aria-label="Toggle navigation">
      <span className="closed">Menu</span><span className="opened">Close</span><i aria-hidden="true"/>
    </button>
    <div popover="auto" ref={panel} id="menu">
      <nav aria-label="Main">{items.map(item=>
        <a key={item} href={'/#'+item.toLowerCase()} onClick={navigate}>{item}<span aria-hidden="true"><Arrow/></span></a>
      )}</nav>
    </div>
  </header>
}
