import type { Place } from '../data/places'

function Card({ place }: { place: Place }) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl dark:bg-neutral-800">
      <img
        src={place.image}
        alt={place.title}
        className="h-48 w-full object-cover"
      />
      <div className="p-5">
        <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
          {place.category}
        </span>
        <h2 className="mt-1 text-lg font-bold text-neutral-900 dark:text-white">
          {place.title}
        </h2>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          {place.description}
        </p>
      </div>
    </article>
  )
}

export default Card
