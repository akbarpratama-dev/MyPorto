'use client'
import {useIndonesian} from './LanguageProvider'

import {useEffect, useRef, useState, type PointerEvent, type ReactNode} from 'react'
import type {Project} from './projectData'
import './receipt.css'

type Phase = 'idle' | 'printing' | 'printed' | 'torn'
const labels = {
  idle: 'Print my portfolio',
  printing: 'Printing…',
  printed: 'Take receipt',
  torn: 'Print again',
}
const tearDistance = 74

export default function Receipt({projects, children}: {projects: Pick<Project, 'name' | 'category'>[]; children: ReactNode}) {
  const id = useIndonesian()
  const [phase, setPhase] = useState<Phase>('idle')
  const pull = useRef<{id: number; x: number; y: number} | null>(null)

  useEffect(() => {
    if (phase !== 'printing') return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setPhase('printed')
      return
    }
    const timer = window.setTimeout(() => setPhase('printed'), 2300)
    return () => window.clearTimeout(timer)
  }, [phase])

  function startPull(event: PointerEvent<HTMLDivElement>) {
    if (phase !== 'printed' || !event.isPrimary || event.button !== 0) return
    const paper = event.currentTarget
    paper.setPointerCapture(event.pointerId)
    pull.current = {id: event.pointerId, x: event.clientX, y: event.clientY}
    paper.dataset.pulling = 'true'
  }

  function release(paper: HTMLDivElement, torn: boolean) {
    pull.current = null
    delete paper.dataset.pulling
    paper.style.removeProperty('transform')
    if (torn) setPhase('torn')
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const start = pull.current
    if (!start || start.id !== event.pointerId) return
    const dy = Math.max(0, event.clientY - start.y)
    const dx = Math.max(-32, Math.min(32, event.clientX - start.x))
    if (dy >= tearDistance) {
      release(event.currentTarget, true)
      return
    }
    event.currentTarget.style.transform = `translate(${dx * .15}px, ${dy * .24}px) rotate(${dx * .07}deg)`
  }

  function endPull(event: PointerEvent<HTMLDivElement>) {
    const start = pull.current
    if (!start || start.id !== event.pointerId) return
    release(event.currentTarget, event.type === 'pointerup' && event.clientY - start.y >= tearDistance)
  }

  return <div className="receipt-machine" data-phase={phase}>
    <div className="printer-shell">
      <div className="printer-controls">
        <span className="printer-light" aria-hidden="true"/>
        <button className="primary" disabled={phase === 'printing'}
          onClick={() => setPhase(phase === 'printed' ? 'torn' : 'printing')}>
          {id ? {idle:'Cetak portofolio saya', printing:'Sedang mencetak…', printed:'Ambil struk', torn:'Cetak lagi'}[phase] : labels[phase]}
        </button>
        <span className="printer-vents" aria-hidden="true"/>
      </div>
      <div className="printer-slot"/>
    </div>
    <span className="sr-only" role="status">
      {phase === 'printed' && (id?'Tarik ke bawah atau pilih Ambil struk.':'Printed. Pull down or select Take receipt.')}
      {phase === 'torn' && (id?'Struk dilepas.':'Receipt detached.')}
    </span>
    <div className="receipt-tray" inert={phase === 'idle' || phase === 'printing'}>
      <div className="receipt-tray-inner">
      <div className="receipt-slip" data-lenis-prevent-touch={phase === 'printed' ? '' : undefined}
        onPointerDown={startPull} onPointerMove={drag} onPointerUp={endPull}
        onPointerCancel={endPull} onLostPointerCapture={endPull}>
        <div className="receipt-paper">
          <strong>AKBAR PRATAMA</strong>
          <p>Fullstack Developer<br/>Sleman, Yogyakarta</p>
          <div className="receipt-block">
            <b>{id ? "PROYEK PILIHAN" : "SELECTED PROJECTS"}</b>
            {projects.map(({name, category}, index) =>
              <p className="receipt-item" key={name}>
                <span>0{index+1}</span><span><b>{name}</b><br/>{category}</span>
              </p>)}
          </div>
          <div className="receipt-block">
            <b>{id ? "PERAN SAAT INI" : "CURRENT ROLE"}</b>
            <p>{id ? "Asisten Lab Pengembangan Web" : "Web Development Lab Assistant"}<br/>Universitas Islam Indonesia</p>
          </div>
          <div className="receipt-links" inert={phase !== 'torn'}>{children}</div>
          <div className="receipt-barcode" aria-hidden="true"/>
          <p>{id ? "Sedikit tentang saya, untuk kamu bawa pulang." : "A little about me, to take home."}<br/>{id ? "Terima kasih sudah mampir!" : "Thanks for stopping by!"}</p>
        </div>
      </div>
      {phase === 'printed' && <span className="tear-hint">{id ? "↓ Tarik ke bawah untuk merobek struk" : "↓ Pull down to tear the receipt"}</span>}
      </div>
    </div>
  </div>
}
