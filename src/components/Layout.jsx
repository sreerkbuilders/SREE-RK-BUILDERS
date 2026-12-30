import { useState } from 'react'
import { Outlet } from 'react-router'

const links = [
  ['Home', '#home'], ['About Us', '#about'], ['Projects', '#projects'],
  ['Services', '#services'], ['Our Team', '#team'], ['Contact Us', '#contact'],
]

export default function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-40 border-b-2 border-gold bg-maroon text-cream">
        <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-4 py-2">
          <a href="#home" className="flex items-center gap-3">
            <img src="/logo.png" alt="" className="size-14 rounded-full bg-cream object-contain p-1" />
            <span className="font-display text-lg text-gold sm:text-2xl">SREE RK BUILDERS</span>
          </a>
          <button className="p-2 text-2xl lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? '✕' : '☰'}
          </button>
          <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col lg:flex lg:w-auto lg:flex-row lg:gap-7`}>
            {links.map(([name, to]) => (
              <li key={to}>
                <a href={to} onClick={() => setOpen(false)} className="block py-3 font-semibold hover:text-gold">{name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t-2 border-gold bg-maroon-dark px-4 py-10 text-cream">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div>
            <p className="font-display text-2xl text-gold">SREE RK BUILDERS</p>
            <p className="mt-1 font-display italic">Where Dreams Become Landmarks.</p>
          </div>
          <address className="not-italic md:text-right">
            8/300, Aathiparasakthi Nagar, Parpakulam Village,<br />
            Krishnapuram, Tirunelveli 627011<br />
            <a href="mailto:info@sreerkbuilders.in" className="text-gold">info@sreerkbuilders.in</a>
          </address>
        </div>
        <p className="mx-auto mt-8 max-w-7xl text-sm opacity-80">© {new Date().getFullYear()} Sree RK Builders. All rights reserved.</p>
      </footer>
    </div>
  )
}
