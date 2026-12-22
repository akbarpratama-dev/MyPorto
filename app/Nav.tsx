'use client'
import {useEffect, useRef, type MouseEvent} from 'react'

function scrollToSection(section: HTMLElement) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  section.focus({preventScroll: true})
  section.scrollIntoView({behavior: reducedMotion ? 'instant' : 'smooth', block: 'start'})
}

export default function Nav() {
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
    const section = document.getElementById(hash.slice(1))
    if (!section) return

    event.preventDefault()
    panel.current?.hidePopover()
    if (location.hash !== hash) history.pushState(null, '', hash)
    scrollToSection(section)
  }

  return <header>
    <a className="brand" href="#home" onClick={navigate}><i aria-hidden="true"/>Akbar Pratama</a>
    <a href="#projects" className="contact" onClick={navigate}>View my projects</a>
    <button type="button" popoverTarget="menu" className="menu" aria-label="Toggle navigation">
      <span className="closed">Menu</span><span className="opened">Close</span><i aria-hidden="true"/>
    </button>
    <div popover="auto" ref={panel} id="menu">
      <nav aria-label="Main">{items.map(item=>
        <a key={item} href={'#'+item.toLowerCase()} onClick={navigate}>{item}<span aria-hidden="true">↗</span></a>
      )}</nav>
    </div>
  </header>
}
