import { useEffect } from 'react'

// Scrolling past the end of a section pulls the page to the next one.
// Sections are marked with `data-stop`. Inside a section taller than the screen
// scrolling stays normal. Mouse wheel and touchpad only: touch screens, small
// windows and reduced motion keep the browser's own scrolling.

const DURATION = 950 // length of a full glide in ms
const QUIET = 180 // pause that ends one wheel or touchpad gesture, in ms

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

export default function useSectionGlide() {
  useEffect(() => {
    const enabled = window.matchMedia(
      '(min-width: 801px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    let frame = 0
    let gliding = false
    let held = false // swallow the rest of the gesture that started a glide
    let lastWheel = 0

    const stop = () => {
      cancelAnimationFrame(frame)
      gliding = false
    }

    const glide = (to: number) => {
      const from = window.scrollY
      const distance = to - from
      const duration = Math.min(DURATION, Math.max(350, Math.abs(distance) * 1.2))
      const start = performance.now()
      gliding = true
      held = true
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        window.scrollTo({ top: from + distance * ease(t), behavior: 'instant' })
        if (t < 1) frame = requestAnimationFrame(step)
        else gliding = false
      }
      frame = requestAnimationFrame(step)
    }

    const onWheel = (event: WheelEvent) => {
      if (!enabled.matches || event.ctrlKey || event.defaultPrevented) return
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      if (document.querySelector('dialog[open]')) return
      if (event.target instanceof HTMLTextAreaElement) return

      const now = performance.now()
      const sameGesture = now - lastWheel < QUIET
      lastWheel = now
      if (gliding || (held && sameGesture)) {
        event.preventDefault()
        return
      }
      held = false

      const delta = event.deltaMode === 1 ? event.deltaY * 40 : event.deltaY
      if (Math.abs(delta) < 4) return

      const y = window.scrollY
      const view = window.innerHeight
      const max = document.documentElement.scrollHeight - view
      const tops = Array.from(document.querySelectorAll('[data-stop]'), (el) =>
        Math.round(el.getBoundingClientRect().top + y),
      )
      const current = tops.filter((top) => top <= y + 2).length - 1
      if (current < 0) return

      let target: number | null = null
      if (delta > 0) {
        const next = tops[current + 1]
        if (next === undefined) return
        const end = next - view // where the bottom of this section meets the screen
        if (y + delta <= end) return
        target = y < end - 2 ? end : Math.min(next, max)
      } else {
        const top = tops[current]
        if (y + delta >= top) return
        if (y > top + 2) target = top
        else if (current > 0) target = Math.max(tops[current - 1], top - view)
      }

      if (target === null || Math.abs(target - y) < 2) return
      event.preventDefault()
      glide(target)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    // A click or a key press takes over from a running glide
    window.addEventListener('pointerdown', stop)
    window.addEventListener('keydown', stop)
    return () => {
      stop()
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('pointerdown', stop)
      window.removeEventListener('keydown', stop)
    }
  }, [])
}
