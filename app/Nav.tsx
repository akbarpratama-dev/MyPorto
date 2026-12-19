'use client'
import {useRef} from 'react'

export default function Nav() {
  const panel = useRef<HTMLDivElement>(null)
  const items = ['Home','About','Projects','Journey','Capabilities','Skills','Activity','Contact']
  return <header>
    <a className="brand" href="#home"><i aria-hidden="true"/>Akbar Pratama</a>
    <a href="#contact" className="contact">Get in touch ↗</a>
    <button type="button" popoverTarget="menu" className="menu">
      <span className="closed">Menu</span><span className="opened">Close</span><i aria-hidden="true"/>
    </button>
    <div popover="auto" ref={panel} id="menu">
      <nav aria-label="Main">{items.map(item=>
        <a key={item} href={'#'+item.toLowerCase()} onClick={()=>panel.current?.hidePopover()}>{item}<span aria-hidden="true">↗</span></a>
      )}</nav>
    </div>
  </header>
}
