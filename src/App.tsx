import './App.css'
import Navbar from './components/Navbar.tsx'
import Gallery from './components/Gallery.tsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex flex-1">
        <main className="flex-1 pl-10">
          <div className="mt-30 mb-30 flex flex-col gap-20 text-center">
            <h1 className="font-black text-7xl">
              NICOLAS RIFFLART
            </h1>

            <p className="font-medium text-3xl"> Formes et espaces géométriques dans une lumière naturaliste. <br />
              Illustrateur basé à Nantes.
            </p>
          </div>

          <Gallery />
        </main>

        <aside className="w-40">
          <div className="fixed top-5 right-5 w-40">
            <Navbar />
          </div>
        </aside>
      </div>
      <footer className="mt-auto w-full bg-card py-8 text-center">
        <p>
          © 2027 Nicolas Rifflart Portfolio. <br />
          Tous droits réservés. L'ensemble des illustrations présentes sur ce site sont protégées par le droit d'auteur. <br />
          Toute reproduction, diffusion ou utilisation sans accord écrit préalable est strictement interdite.
        </p>
      </footer>
    </div>
  )
}

export default App
