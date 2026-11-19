'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    // Hide initially until mouse moves so it doesn't get stuck in the top-left corner
    gsap.set(cursor, { opacity: 0 })

    if (!window.matchMedia('(hover: hover)').matches) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let curX = mouseX
    let curY = mouseY
    let firstMove = false

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!firstMove) {
        firstMove = true
        curX = mouseX
        curY = mouseY
        gsap.set(cursor, { opacity: 1, x: curX, y: curY })
      }
    }

    gsap.ticker.add(() => {
      if (!firstMove) return
      curX += (mouseX - curX) * 0.15
      curY += (mouseY - curY) * 0.15
      gsap.set(cursor, { x: curX, y: curY })
    })

    window.addEventListener('mousemove', onMove)

    // Hover state on interactive elements
    const interactives = document.querySelectorAll(
      'a, button, [data-cursor="hover"], .program-row, .facility-card'
    )

    const enterHover = () => cursor.classList.add('hovering')
    const leaveHover = () => cursor.classList.remove('hovering')
    const mouseDown  = () => cursor.classList.add('clicking')
    const mouseUp    = () => cursor.classList.remove('clicking')

    interactives.forEach((el) => {
      el.addEventListener('mouseenter', enterHover)
      el.addEventListener('mouseleave', leaveHover)
    })
    window.addEventListener('mousedown', mouseDown)
    window.addEventListener('mouseup', mouseUp)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', mouseDown)
      window.removeEventListener('mouseup', mouseUp)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', enterHover)
        el.removeEventListener('mouseleave', leaveHover)
      })
      gsap.ticker.remove(() => {})
    }
  }, [])

  return <div ref={cursorRef} className="cursor" aria-hidden="true" />
}
