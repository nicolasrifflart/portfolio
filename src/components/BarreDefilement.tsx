import { useEffect, useRef } from 'react'

export default function BarreDefilement() {
  const barre = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function actualiser() {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const part = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (barre.current) barre.current.style.transform = `scaleY(${part})`
    }
    actualiser()
    window.addEventListener('scroll', actualiser, { passive: true })

    const observateur = new ResizeObserver(actualiser)
    observateur.observe(document.body)
    window.addEventListener('resize', actualiser)
    return () => {
      window.removeEventListener('scroll', actualiser)
      window.removeEventListener('resize', actualiser)
      observateur.disconnect()
    }
  }, [])

  return (
    <div aria-hidden="true" className="fixed inset-y-0 left-0 z-10 hidden w-5 bg-[var(--text)]/10 sm:block">
      <div ref={barre} className="h-full w-full rounded-b-xl origin-top bg-[var(--text)]/30" style={{ transform: 'scaleY(0)' }} />
    </div>
  )
}
