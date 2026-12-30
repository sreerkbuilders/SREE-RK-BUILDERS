import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

const input = 'w-full rounded-md border border-maroon/30 bg-white p-3'
const button = 'rounded-md bg-maroon px-5 py-3 font-bold text-cream disabled:opacity-50'

// Shrinks a photo so it fits inside a Firestore document
async function compress(file) {
  const img = await createImageBitmap(file)
  let size = 1400
  let data
  do {
    const scale = Math.min(1, size / Math.max(img.width, img.height))
    const canvas = document.createElement('canvas')
    canvas.width = img.width * scale
    canvas.height = img.height * scale
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
    data = canvas.toDataURL('image/jpeg', 0.75)
    size *= 0.8
  } while (data.length > 300000)
  return data
}

function Login() {
  const [error, setError] = useState('')
  async function submit(e) {
    e.preventDefault()
    const { email, password } = Object.fromEntries(new FormData(e.target))
    setError('')
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch {
      setError('Login failed. Check your email and password.')
    }
  }
  return (
    <form onSubmit={submit} className="mx-auto mt-24 max-w-sm space-y-4 px-4">
      <h1 className="text-3xl text-maroon">Admin login</h1>
      <input name="email" type="email" placeholder="Email" required className={input} />
      <input name="password" type="password" placeholder="Password" required className={input} />
      <button className={button}>Log in</button>
      {error && <p role="alert">{error}</p>}
    </form>
  )
}

function Dashboard() {
  const [items, setItems] = useState([])
  const [editing, setEditing] = useState(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function load() {
    const snap = await getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')))
    setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
  }
  useEffect(() => { load().catch(() => setMessage('Could not load projects.')) }, [])

  async function save(e) {
    e.preventDefault()
    const form = e.target
    const { photo, ...data } = Object.fromEntries(new FormData(form))
    setBusy(true)
    setMessage('')
    try {
      if (photo.size) data.image = await compress(photo)
      if (editing) await updateDoc(doc(db, 'projects', editing.id), data)
      else await addDoc(collection(db, 'projects'), { ...data, createdAt: serverTimestamp() })
      form.reset()
      setEditing(null)
      setMessage('Project saved.')
      await load()
    } catch {
      setMessage('Could not save. Use a JPG or PNG photo and check your admin access.')
    }
    setBusy(false)
  }

  async function remove(p) {
    if (!window.confirm(`Delete "${p.title}"?`)) return
    try {
      await deleteDoc(doc(db, 'projects', p.id))
      if (editing?.id === p.id) setEditing(null)
      await load()
    } catch {
      setMessage('Could not delete. Check your admin access.')
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl text-maroon">Projects</h1>
        <button onClick={() => signOut(auth)} className="font-bold underline">Log out</button>
      </div>
      <form key={editing?.id ?? 'new'} onSubmit={save} className="mt-6 space-y-3">
        <input name="title" placeholder="Project name" defaultValue={editing?.title} required className={input} />
        <input name="location" placeholder="Location" defaultValue={editing?.location} className={input} />
        <select name="status" defaultValue={editing?.status ?? 'Completed'} className={input}>
          <option>Completed</option>
          <option>Ongoing</option>
        </select>
        <textarea name="details" placeholder="Project details" rows="4" maxLength="600" defaultValue={editing?.details} className={input} />
        <input name="photo" type="file" accept="image/*" required={!editing} className={input} />
        <button disabled={busy} className={button}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add project'}</button>
        {editing && <button type="button" onClick={() => setEditing(null)} className="ml-4 underline">Cancel</button>}
        {message && <p role="status">{message}</p>}
      </form>
      <ul className="mt-8 space-y-3">
        {items.map((p) => (
          <li key={p.id} className="flex items-center gap-3 rounded-md bg-white p-2">
            <img src={p.image} alt="" className="size-16 rounded object-cover" />
            <span className="flex-1 font-semibold">{p.title}</span>
            <button onClick={() => { setEditing(p); window.scrollTo(0, 0) }} className="underline">Edit</button>
            <button onClick={() => remove(p)} className="text-red-700 underline">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Admin() {
  const [user, setUser] = useState()
  useEffect(() => onAuthStateChanged(auth, setUser), [])
  if (user === undefined) return <p className="p-8">Loading…</p>
  return user ? <Dashboard /> : <Login />
}
