"use client"

import { useRef, useState } from 'react'

type Bloc =
  | { type: 'colonnes'; gauche: number[]; droite: number[] }
  | { type: 'pleine'; image: number[] }

const blocs: Bloc[] = [
  { type: 'colonnes', gauche: [1, 3, 10], droite: [2, 4, 6, 7] },
  { type: 'pleine', image: [5] },
  { type: 'pleine', image: [8, 9] },
]

const titres: Record<number, string> = {
  1: 'Titre 1', 2: 'Titre 2', 3: 'Titre 3', 4: 'Titre 4', 5: 'Titre 5',
  6: 'Titre 6', 7: 'Titre 7', 8: 'Titre 8', 9: 'Retour en ville, 2026', 10: 'Titre 10',
}

function Illustration({ numero }: { numero: number }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [ouvert, setOuvert] = useState(false)

  function ouvrir() {
    setOuvert(true)
    dialog.current?.showModal()
  }

  return (
    <>
      <button type="button" onClick={ouvrir} className="block w-full h-full cursor-zoom-in">
        <img
          src={`dessins/${numero}.svg`}
          alt={titres[numero]}
          className="rounded-xl"
        />

        <div className="absolute inset-0 hover:bg-[var(--hover)]/10 p-6 transition-colors duration-200"></div>
      </button>

      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        onClose={() => setOuvert(false)}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out bg-transparent p-4 backdrop:bg-black/80 open:flex"
      >
        {ouvert && (
          <figure
            onClick={(e) => e.stopPropagation()}
            className="m-auto flex cursor-default flex-col items-center gap-4"
          >
            <img
              src={`dessins/${numero}.svg`}
              alt={titres[numero]}
              className="max-h-[80dvh] max-w-[90vw]"
            />
            <figcaption className="text-center text-2xl text-white">
              {titres[numero]}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}

export default function Gallery() {
  return (
    <section className="mx-auto flex w-fit flex-col gap-5 px-20 py-20">
      {blocs.map((bloc, index) =>
        bloc.type === 'pleine' ? (
          bloc.image.map((numero) => (
            <div className="group relative rounded-lg hover:shadow-xl transition-shadow duration-200">
              <Illustration key={numero} numero={numero} />
            </div>
          ))
        ) : (
          <div key={index} className="grid grid-cols-2 gap-5">
            {[bloc.gauche, bloc.droite].map((colonne, i) => (
              <div key={i} className="flex flex-col gap-5">
                {colonne.map((numero) => (
                  <div className="group relative rounded-lg hover:shadow-xl transition-shadow duration-200">
                    <Illustration key={numero} numero={numero} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ),
      )}
    </section>
  )
}
