import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

interface MediaProps {
  image: string
  video?: string
  alt: string
  eager?: boolean
}

// Shows an image, or a muted looping video with a pause button when `video` is set.
export default function Media({ image, video, alt, eager }: MediaProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [autoPlay] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [playing, setPlaying] = useState(false)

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
        autoPlay={autoPlay}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="media-toggle"
        onClick={toggle}
        aria-label={playing ? 'Pause video' : 'Play video'}
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </>
  )
}
