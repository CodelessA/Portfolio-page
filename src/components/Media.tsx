import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

interface MediaProps {
  image: string
  video?: string
  alt: string
  eager?: boolean
  controls?: boolean
}

// Shows an image, or a muted looping video when `video` is set.
// Background videos get a small pause button. With `controls` the video gets the
// native player (so sound can be turned on) and only plays while on screen.
export default function Media({ image, video, alt, eager, controls }: MediaProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [autoPlay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !controls) return
    let resume = autoPlay
    let seen = false
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen = true
          if (resume) el.play().catch(() => {})
        } else if (seen) {
          seen = false
          resume = !el.paused
          el.pause()
        }
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [autoPlay, controls, video])

  if (!video) {
    return <img className="media" src={image} alt={alt} loading={eager ? 'eager' : 'lazy'} />
  }

  const toggle = () => {
    const el = ref.current
    if (!el) return
    if (el.paused) void el.play()
    else el.pause()
  }

  return (
    <>
      <video
        ref={ref}
        className="media"
        src={video}
        poster={image}
        aria-label={alt}
        autoPlay={autoPlay && !controls}
        controls={controls}
        preload={controls ? 'none' : 'auto'}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!controls && (
        <button
          type="button"
          className="media-toggle"
          onClick={toggle}
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      )}
    </>
  )
}
