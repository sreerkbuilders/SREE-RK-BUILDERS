import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'

export default function Projects() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')))
      .then((snap) => setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
      .catch(() => setError(true))
  }, [])

  return (
    <section id="projects" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16">
      <h2 className="text-3xl text-maroon sm:text-4xl">Our projects</h2>
      {error && <p className="mt-6">Projects could not load. Please refresh the page.</p>}
      {!error && !items && <p className="mt-6">Loading projects…</p>}
      {items?.length === 0 && <p className="mt-6">Our project photos are coming soon.</p>}
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {items?.map((p) => (
          <li key={p.id} className="overflow-hidden rounded-lg border-b-4 border-gold bg-white">
            <img src={p.image} alt={p.title} loading="lazy" className="aspect-4/3 w-full object-cover" />
            <div className="p-4">
              <h3 className="text-xl text-maroon">{p.title}</h3>
              <p className="text-sm font-semibold">{[p.location, p.status].filter(Boolean).join(', ')}</p>
              <p className="mt-2">{p.details}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
