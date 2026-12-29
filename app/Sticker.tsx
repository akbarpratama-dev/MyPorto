'use client'

import {useIndonesian} from './LanguageProvider'
import {useEffect, useRef, useState, type KeyboardEvent, type PointerEvent} from 'react'
import './stickers.css'

type Point = {x: number; y: number}
type StickerName = 'coding' | 'book' | 'gdgoc' | 'flag' | 'globe'

export default function Sticker({name, label, x, card}: {
  name: StickerName
  label: string
  x: number
  card?: number
}) {
  const id = useIndonesian()
  const button = useRef<HTMLButtonElement>(null)
  const drag = useRef<{id: number; start: Point; pointer: Point} | null>(null)
  const [held, setHeld] = useState(false)
  const storageKey = 'portfolio-sticker:' + name

  function bounds(node: HTMLButtonElement): Point {
    const surface = node.parentElement!
    return {
      x: Math.max(0, surface.clientWidth - node.offsetWidth - 8),
      y: Math.max(0, surface.clientHeight - node.offsetHeight - 8),
    }
  }

  useEffect(() => {
    const node = button.current!
    const surface = node.parentElement!
    const anchor = card === undefined ? null : surface.querySelectorAll<HTMLElement>('.memory')[card]
    let saved: Point | null = null
    try {
      const value = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
      if (Number.isFinite(value?.x) && Number.isFinite(value?.y)) saved = value
    } catch {
      // Stickers can also be moved when storage is unavailable.
    }

    function layout() {
      if (drag.current) return
      const limit = bounds(node)
      const natural = {
        x: surface.clientWidth * x - node.offsetWidth / 2,
        y: anchor ? anchor.offsetTop + 28 : Math.min(112, surface.clientHeight * .16),
      }
      const placed = node.dataset.moved ? {
        x: node.offsetLeft,
        y: node.offsetTop,
      } : saved ? {x: saved.x * limit.x, y: saved.y * limit.y} : natural
      place(node, placed)
      node.style.visibility = 'visible'
    }

    const resize = new ResizeObserver(layout)
    resize.observe(surface)
    if (anchor) surface.querySelectorAll('.memory').forEach(memory => resize.observe(memory))
    layout()
    return () => resize.disconnect()
  }, [card, storageKey, x])

  function place(node: HTMLButtonElement, point: Point) {
    const limit = bounds(node)
    const px = Math.max(0, Math.min(limit.x, point.x))
    const py = Math.max(0, Math.min(limit.y, point.y))
    node.style.left = px + 'px'
    node.style.top = py + 'px'
    return {x: px / (limit.x || 1), y: py / (limit.y || 1)}
  }

  function remember(node: HTMLButtonElement) {
    const position = place(node, {x: node.offsetLeft, y: node.offsetTop})
    node.dataset.moved = 'true'
    try {
      localStorage.setItem(storageKey, JSON.stringify(position))
    } catch {
      // The current placement remains usable for this visit.
    }
  }

  function pickUp(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 || !event.isPrimary) return
    const node = event.currentTarget
    node.setPointerCapture(event.pointerId)
    drag.current = {
      id: event.pointerId,
      start: {x: node.offsetLeft, y: node.offsetTop},
      pointer: {x: event.clientX, y: event.clientY},
    }
    setHeld(true)
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const active = drag.current
    if (!active || active.id !== event.pointerId) return
    place(event.currentTarget, {
      x: active.start.x + event.clientX - active.pointer.x,
      y: active.start.y + event.clientY - active.pointer.y,
    })
  }

  function putDown(event: PointerEvent<HTMLButtonElement>) {
    if (drag.current?.id !== event.pointerId) return
    drag.current = null
    remember(event.currentTarget)
    setHeld(false)
  }

  function moveWithKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const directions: Record<string, Point> = {
      ArrowLeft: {x: -1, y: 0}, ArrowRight: {x: 1, y: 0},
      ArrowUp: {x: 0, y: -1}, ArrowDown: {x: 0, y: 1},
    }
    const direction = directions[event.key]
    if (!direction) return
    event.preventDefault()
    const node = event.currentTarget
    const step = event.shiftKey ? 32 : 10
    place(node, {x: node.offsetLeft + step * direction.x, y: node.offsetTop + step * direction.y})
    remember(node)
  }

  return <button ref={button} type="button" className={`portfolio-sticker sticker-${name}`}
    aria-label={id ? `Stiker ${label}. Geser atau gunakan tombol panah.` : `${label} sticker. Drag or use arrow keys to move.`}
    data-held={held} data-lenis-prevent-touch=""
    onPointerDown={pickUp} onPointerMove={move} onPointerUp={putDown}
    onPointerCancel={putDown} onLostPointerCapture={putDown}
    onKeyDown={moveWithKeys}>
    <img src={`/stickers/${name}.webp`} alt="" draggable={false} width={320} height={320}/>
  </button>
}
