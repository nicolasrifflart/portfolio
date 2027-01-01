import { useLayoutEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'

const GROSSISSEMENT = 3

export default function Visionneuse({ src, titre }: { src: string; titre: string }) {
  // largeur de l'image agrandie + point cliqué (entre 0 et 1), ou null sans zoom
  const [zoom, setZoom] = useState<{ largeur: number; x: number; y: number } | null>(null)
  const zone = useRef<HTMLDivElement>(null)
  const glisse = useRef({ x: 0, y: 0, bouge: false })

  useLayoutEffect(() => {
    const z = zone.current
    if (!zoom || !z) return
    z.scrollLeft = zoom.x * z.scrollWidth - z.clientWidth / 2
    z.scrollTop = zoom.y * z.scrollHeight - z.clientHeight / 2
  }, [zoom])

  function zoomer(e: MouseEvent<HTMLImageElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    // Au clavier, il n'y a pas de point cliqué : on vise le centre
    const clavier = e.detail === 0
    setZoom({
      largeur: r.width * GROSSISSEMENT,
      x: clavier ? 0.5 : (e.clientX - r.left) / r.width,
      y: clavier ? 0.5 : (e.clientY - r.top) / r.height,
    })
  }

  function appuyer(e: PointerEvent) {
    glisse.current = { x: e.clientX, y: e.clientY, bouge: false }
  }

  // Déplacement à la souris ; au doigt, le navigateur fait défiler tout seul
  function deplacer(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || e.buttons !== 1 || !zone.current) return
    const dx = e.clientX - glisse.current.x
    const dy = e.clientY - glisse.current.y
    if (!glisse.current.bouge && Math.hypot(dx, dy) < 4) return
    zone.current.scrollLeft -= dx
    zone.current.scrollTop -= dy
    glisse.current = { x: e.clientX, y: e.clientY, bouge: true }
  }

  if (zoom) {
    return (
      <div
        ref={zone}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={appuyer}
        onPointerMove={deplacer}
        className="absolute inset-0 flex overflow-auto"
      >
        <button type="button" aria-label="Dézoomer" onClick={() => { if (!glisse.current.bouge) setZoom(null) }} className="m-auto block shrink-0 cursor-grab active:cursor-grabbing">
          <img src={src} alt={titre} draggable={false} style={{ width: zoom.largeur }} className="max-w-none select-none" />
        </button>
      </div>
    )
  }

  return (
    <figure onClick={(e) => e.stopPropagation()} className="m-auto flex cursor-default flex-col items-center gap-4">
      <button type="button" aria-label="Zoomer sur les détails" className="cursor-zoom-in">
        <img src={src} alt={titre} onClick={zoomer} className="max-h-[75dvh] max-w-[90vw]" />
      </button>
      <figcaption className="text-center text-lg text-white sm:text-2xl">{titre}</figcaption>
    </figure>
  )
}
