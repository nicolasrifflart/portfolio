import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import Visionneuse from './Visionneuse.tsx'
import { blocs, oeuvres, type Categorie } from '../data.ts'

function Illustration({ numero }: { numero: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [charger, setCharger] = useState(false)
  const { titre, largeur, hauteur } = oeuvres[numero]
  const src = `dessins/${numero}.svg`

  function ouvrir() {
    setCharger(true)
    dialog.current?.showModal()
  }

  return (
    <>
      <button type="button" onClick={ouvrir} aria-label={`Agrandir : ${titre}`} className="relative block w-full cursor-zoom-in rounded-lg transition-shadow duration-200 hover:shadow-xl">
        <img src={src} alt={titre} width={largeur} height={hauteur} loading="lazy" className="h-auto w-full rounded-xl" />
        <span className="absolute inset-0 transition-colors duration-200 hover:bg-[var(--hover)]/10" />
      </button>

      <dialog
        ref={dialog}
        aria-label={titre}
        onClick={() => dialog.current?.close()}
        onClose={() => setCharger(false)}
        className="visionneuse fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out p-4 open:flex"
      >
        <button type="button" aria-label="Fermer" className="absolute top-4 right-4 z-10 cursor-pointer rounded-full bg-black/60 p-2 text-white">
          <X />
        </button>
        {charger && <Visionneuse src={src} titre={titre} />}
      </dialog>
    </>
  )
}

function Colonnes({ colonnes }: { colonnes: number[][] }) {
  return (
    <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2">
      {colonnes.map((colonne, i) => (
        <div key={i} className="flex flex-col gap-5">
          {colonne.map((numero) => <Illustration key={numero} numero={numero} />)}
        </div>
      ))}
    </div>
  )
}

export default function Gallery({ filtre }: { filtre: Categorie }) {
  // Vue filtrée : on répartit les images restantes sur deux colonnes équilibrées
  const filtrees = Object.keys(oeuvres).map(Number).filter((n) => oeuvres[n].categorie === filtre)

  return (
    <section key={filtre} className="apparition mx-auto flex w-full max-w-[1560px] flex-col gap-5 px-4 py-10 sm:px-8 xl:px-20">
      {filtre == 'vivace' ? (
        <h3 className="sm:text-2xl xl:text-2xl text-center">Livre vivace</h3>
      ) : filtre == 'illustrations' ? (
        <h3 className="sm:text-4xl text-center">Illustrations</h3>
      ) : null}
      {filtre === 'tout' ? (
        blocs.map((bloc, i) =>
          bloc.type === 'colonnes' ? (
            <Colonnes key={i} colonnes={[bloc.gauche, bloc.droite]} />
          ) : (
            bloc.images.map((numero) => <Illustration key={numero} numero={numero} />)
          ),
        )
      ) : (
        <Colonnes colonnes={[0, 1].map((reste) => filtrees.filter((_, i) => i % 2 === reste))} />
      )}
    </section>
  )
}
