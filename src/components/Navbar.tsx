import Filtre, { type PropsFiltre } from './Filtre.tsx'

function Logo({ nom, className }: { nom: string; className: string }) {
  return (
    <span className={`relative block ${className}`}>
      <img src={`${nom}.svg`} alt="" className="absolute inset-0 h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0" />
      <img src={`${nom}Hover.svg`} alt="" className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
    </span>
  )
}

function remonter() {
  const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' })
}

export default function Navbar(props: PropsFiltre) {
  return (
    <nav aria-label="Navigation principale" className="flex items-center justify-center gap-5 lg:flex-col lg:gap-3">
      <button type="button" aria-label="Revenir en haut" onClick={remonter} className="group cursor-pointer rounded-full">
        <Logo nom="logo" className="h-16 w-16 lg:h-30 lg:w-30" />
      </button>
      <a href="https://www.instagram.com/nicolas.rifflart/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="group rounded-lg">
        <Logo nom="instagram" className="h-10 w-10 lg:h-12 lg:w-12" />
      </a>
      <a href="https://nicolasrifflartcv.tiiny.site" target="_blank" rel="noopener noreferrer" className="rounded-lg text-2xl transition-colors duration-200 hover:text-[var(--hover)] lg:text-3xl lg:mt-5">
        CV
      </a>
      <Filtre {...props} />
    </nav>
  )
}
