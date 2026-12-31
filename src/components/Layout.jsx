import { useState } from 'react'
import { Outlet } from 'react-router'

const links = [
  ['Home', '#home'], ['About', '#about'], ['Services', '#services'],
  ['Projects', '#projects'], ['Team', '#team'], ['FAQ', '#faq'], ['Contact', '#contact'],
]

export default function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-40 border-b-2 border-gold bg-maroon text-cream">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-2">
          <a href="#home" className="flex items-center gap-3">
            <img src="/logo.png" alt="Sree RK Builders logo" className="size-14 rounded-full bg-cream object-contain p-1" />
            <span className="font-display text-lg text-gold sm:text-2xl">SREE RK BUILDERS</span>
          </a>
          <button className="p-2 text-2xl lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? '✕' : '☰'}
          </button>
          <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col lg:flex lg:w-auto lg:flex-row lg:gap-6`}>
            {links.map(([name, to]) => (
              <li key={to}>
                <a href={to} onClick={() => setOpen(false)} className="block py-3 font-semibold hover:text-gold">{name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="border-t-2 border-gold bg-maroon-dark px-4 pt-10 pb-24 text-cream">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div>
            <p className="font-display text-2xl text-gold">SREE RK BUILDERS</p>
            <p className="mt-1 font-display italic">Where Dreams Become Landmarks.</p>
            <p className="mt-3">Builders serving Palayamkottai and Tirunelveli.</p>
          </div>
          <address className="not-italic md:text-right">
            8/300, Aathiparasakthi Nagar, Parpakulam Village,<br />
            Krishnapuram, Tirunelveli 627011<br />
            <a href="mailto:info@sreerkbuilders.in" className="text-gold">info@sreerkbuilders.in</a>
          </address>
        </div>
        <div className="mx-auto mt-8 flex max-w-7xl flex-wrap justify-between gap-3 text-sm">
          <p>© {new Date().getFullYear()} Sree RK Builders.</p>
          <a href="/admin" className="underline">Admin login</a>
        </div>
      </footer>

      <a href="#contact" className="fixed right-4 bottom-4 z-30 rounded-full bg-gold px-5 py-3 font-bold text-maroon-dark shadow-lg">
        Get a quote
      </a>
    </div>
  )
}