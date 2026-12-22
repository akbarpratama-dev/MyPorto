'use client'

import {useEffect, useRef, useState, type PointerEvent, type ReactNode} from 'react'
import './receipt.css'

type Phase = 'idle' | 'printing' | 'printed' | 'torn'
const projects = [
  ['LaporWarga', 'Civic reporting platform'],
  ['Lektura', 'Academic document chatbot'],
  ['Timerly', 'Timed exam practice'],
]
const labels = {
  idle: 'Print my portfolio',
  printing: 'Printing…',
  printed: 'Take receipt',
  torn: 'Print again',
}
const tearDistance = 74

export default function Receipt({children}: {children: ReactNode}) {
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
          {labels[phase]}
        </button>
        <span className="printer-vents" aria-hidden="true"/>
      </div>
      <div className="printer-slot"/>
    </div>
    <span className="sr-only" role="status">
      {phase === 'printed' && 'Printed. Pull down or select Take receipt.'}
      {phase === 'torn' && 'Receipt detached.'}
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
            <b>SELECTED PROJECTS</b>
            {projects.map(([name, description], index) =>
              <p className="receipt-item" key={name}>
                <span>0{index+1}</span><span><b>{name}</b><br/>{description}</span>
              </p>)}
          </div>
          <div className="receipt-block">
            <b>CURRENT ROLE</b>
            <p>Web Development Lab Assistant<br/>Universitas Islam Indonesia</p>
          </div>
          <div className="receipt-links" inert={phase !== 'torn'}>{children}</div>
          <div className="receipt-barcode" aria-hidden="true"/>
          <p>Thanks for visiting!</p>
        </div>
      </div>
      {phase === 'printed' && <span className="tear-hint">↓ Pull down to tear</span>}
      </div>
    </div>
  </div>
}
