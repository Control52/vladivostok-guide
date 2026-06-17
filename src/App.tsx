import Card from './components/Card'
import { places } from './data/places'

function App() {
  return (
    <div className="min-h-svh bg-neutral-50 dark:bg-neutral-900">
      {/* Шапка */}
      <header className="mx-auto max-w-6xl px-6 pt-10 pb-6">
        <h1 className="text-3xl font-bold text-blue-600">
          Гайд по Владивостоку 🌊
        </h1>
        <p className="mt-2 text-neutral-600 dark:text-neutral-300">
          Главные места города, которые стоит увидеть.
        </p>
      </header>

      {/* Сетка карточек: 1 колонка на телефоне, 2 на планшете, 3 на десктопе */}
      <main className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <Card key={place.id} place={place} />
          ))}
        </div>
      </main>
    </div>
  )
}

export default App
