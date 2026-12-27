import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Shot } from '../data/content'

export default function Lightbox({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (shot && !dialog.open) dialog.showModal()
    if (!shot && dialog.open) dialog.close()
  }, [shot])

  return (
    <dialog ref={ref} className="lightbox" onClose={onClose} onClick={onClose}>
      {shot && <img src={shot.src} alt={shot.alt} />}
      <button type="button" className="lightbox-close" aria-label="Close">
        <X size={20} />
      </button>
    </dialog>
  )
}
