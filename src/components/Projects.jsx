import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'

export default function Projects() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState(false)
  const [filter, setFilter] = useState('All')
  const [photo, setPhoto] = useState(null)

  useEffect(() => {
    getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')))
      .then((snap) => setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => setError(true))
  }, [])

  const shown = items?.filter((p) => filter === 'All' || p.status === filter)

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16">
      <h2 className="text-3xl text-maroon sm:text-4xl">Our projects</h2>
      <div className="mt-5 flex flex-wrap gap-3">
        {['All', 'Completed', 'Ongoing'].map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`rounded-full border-2 border-maroon px-4 py-2 font-bold ${filter === f ? 'bg-maroon text-cream' : 'text-maroon'}`}>
            {f}
          </button>
        ))}
      </div>
      {error && <p className="mt-6">Projects could not load. Please refresh.</p>}
      {!error && !items && <p className="mt-6">Loading projects…</p>}
      {shown?.length === 0 && <p className="mt-6">Photos coming soon.</p>}
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {shown?.map((p) => (
          <li key={p.id} className="overflow-hidden rounded-lg border-b-4 border-gold bg-white">
            <button onClick={() => setPhoto(p)} className="block w-full cursor-zoom-in">
              <img src={p.image} alt={`${p.title} by Sree RK Builders`} loading="lazy" className="aspect-4/3 w-full object-cover" />
            </button>
            <div className="p-4">
              <h3 className="text-xl text-maroon">{p.title}</h3>
              <p className="text-sm font-semibold">{[p.location, p.status].filter(Boolean).join(', ')}</p>
              <p className="mt-2">{p.details}</p>
            </div>
          </li>
        ))}
      </ul>
      {photo && (
        <button onClick={() => setPhoto(null)} aria-label="Close photo" className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4">
          <img src={photo.image} alt={photo.title} className="max-h-[90svh] max-w-full" />
        </button>
      )}
    </section>
  )
}