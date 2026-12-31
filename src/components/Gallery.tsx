"use client"

type Bloc =
  | { type: 'colonnes'; gauche: number[]; droite: number[] }
  | { type: 'pleine'; image: number[] }

const blocs: Bloc[] = [
  { type: 'colonnes', gauche: [1, 3], droite: [2, 4] },
  { type: 'pleine', image: [5] },
  { type: 'colonnes', gauche: [6], droite: [7] },
  { type: 'pleine', image: [8, 9] },
  { type: 'colonnes', gauche: [10], droite: [] }
]

function Illustration({ numero }: { numero: number }) {
  return (
    <img
      src={`dessins/${numero}.svg`}
      alt={`Illustration ${numero}`}
      className="block w-full h-auto"
    />
  )
}

export default function Gallery() {
  return (
    <section className="mx-auto flex w-fit flex-col gap-10 px-4 py-20">
      {blocs.map((bloc, index) =>
        bloc.type === 'pleine' ? (
          bloc.image.map((numero) => (
            <Illustration key={numero} numero={numero} />
          ))
        ) : (
          <div key={index} className="grid grid-cols-2 items-center gap-4">
            {[bloc.gauche, bloc.droite].map((colonne, i) => (
              <div key={i} className="flex flex-col gap-8">
                {colonne.map((numero) => (
                  <Illustration key={numero} numero={numero} />
                ))}
              </div>
            ))}
          </div>
        ),
      )}
    </section>
  )
}
