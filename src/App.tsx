import { useState } from 'react'
import BarreDefilement from './components/BarreDefilement.tsx'
import Navbar from './components/Navbar.tsx'
import Gallery from './components/Gallery.tsx'
import type { Categorie } from './data.ts'

function App() {
  const [filtre, setFiltre] = useState<Categorie>('tout')

  return (
    <div className="flex min-h-screen flex-col">
      <BarreDefilement />
      <div className="flex flex-1 flex-col lg:flex-row">
        <header className="pt-5 lg:order-2 lg:w-44 lg:shrink-0">
          <div className="lg:fixed lg:top-5 lg:right-5 lg:w-40">
            <Navbar filtre={filtre} onChange={setFiltre} />
          </div>
        </header>

        <main className="min-w-0 flex-1 lg:pl-10">
          <div className="my-10 flex flex-col gap-8 px-4 text-center lg:my-30 lg:gap-20">
            <h1 className="text-4xl font-black sm:text-5xl xl:text-7xl">NICOLAS RIFFLART</h1>
            <p className="text-base font-medium sm:text-xl xl:text-2xl">
              Formes et espaces géométriques dans une lumière naturaliste <br />
              Illustrateur basé à Nantes
            </p>
          </div>
          <Gallery filtre={filtre} />
        </main>
      </div>

      <footer className="px-4 py-8 text-center text-sm sm:text-base">
        <p>
          © {new Date().getFullYear()} Nicolas Rifflart Portfolio. <br />
          Tous droits réservés. L'ensemble des illustrations présentes sur ce site sont protégées par le droit d'auteur. <br />
          Toute reproduction, diffusion ou utilisation sans accord écrit préalable est strictement interdite.
        </p>
      </footer>
    </div>
  )
}

export default App
