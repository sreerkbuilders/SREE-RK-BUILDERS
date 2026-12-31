import { useState } from 'react'
import Projects from '../components/Projects.jsx'
import Contact from '../components/Contact.jsx'

const services = [
  ['House Construction', 'Independent houses and villas, from foundation to handover.'],
  ['Commercial Buildings', 'Shops, offices and institutional buildings.'],
  ['Renovation', 'Remodelling, extensions and repairs.'],
  ['Architectural Planning', 'Floor plans and elevations to suit your plot and budget.'],
  ['Structural Design', 'Safe and efficient structural drawings.'],
  ['Interior Works', 'Kitchens, wardrobes, ceilings and finishing.'],
]
const steps = [
  ['Consultation', 'Tell us your plot, needs and budget.'],
  ['Plan and estimate', 'We prepare a layout and cost estimate.'],
  ['Construction', 'Work proceeds in clear, agreed stages.'],
  ['Handover', 'We inspect the work with you and hand over.'],
]
const faqs = [
  ['Looking for builders in Palayamkottai?', 'Sree RK Builders takes up residential and commercial work in Palayamkottai and across Tirunelveli.'],
  ['What affects construction cost?', 'Built-up area, soil and foundation, materials, design and finishes. We estimate after understanding your plot.'],
  ['Do you renovate old houses?', 'Yes, we take up remodelling, extensions and repairs.'],
  ['How do I get a quote?', 'Send your details through the contact form below.'],
]

function Director() {
  const [missing, setMissing] = useState(false)
  const box = 'mx-auto aspect-4/5 w-full max-w-xs rounded-t-full border-4 border-gold'
  return missing
    ? <div className={`${box} grid place-items-center bg-maroon font-display text-6xl text-gold`}>R</div>
    : <img src="/public/founder.png" alt="P. Ravichandran, Director of Sree RK Builders" onError={() => setMissing(true)} className={`${box} object-cover`} />
}

const wrap = 'mx-auto max-w-7xl scroll-mt-20 px-4 py-16'
const title = 'text-3xl text-maroon sm:text-4xl'

function Cards({ items }) {
  return (
    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([name, text]) => (
        <li key={name} className="rounded-lg border-t-4 border-gold bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
          <h3 className="text-xl text-maroon">{name}</h3>
          <p className="mt-2">{text}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Home() {
  return (
    <>
      <section id="home" className="scroll-mt-20 bg-maroon-dark bg-cover bg-center text-cream"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(74,7,7,.95), rgba(74,7,7,.4)), url('/public/hero.png')" }}>
        <div className="mx-auto flex min-h-[75svh] max-w-7xl flex-col justify-center px-4 py-16">
          <h1 className="max-w-3xl text-4xl leading-tight text-gold sm:text-6xl">Where Dreams Become Landmarks.</h1>
          <p className="mt-5 max-w-xl text-lg">Sree RK Builders: building construction in Palayamkottai and Tirunelveli.</p>
          <a href="#projects" className="mt-8 self-start rounded-md bg-gold px-6 py-3 font-bold text-maroon-dark">Explore our projects</a>
        </div>
      </section>

      <section id="about" className={wrap}>
        <h2 className={title}>About Sree RK Builders</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">
          We are a construction company based at Krishnapuram, Tirunelveli. From planning to handover,
          we help families and businesses in and around Palayamkottai build with quality and integrity.
        </p>
      </section>

      <section className="bg-white">
        <div className={`${wrap} grid items-center gap-10 md:grid-cols-[320px_1fr]`}>
          <Director />
          <div>
            <h2 className={title}>Director’s message</h2>
            <blockquote className="mt-5 text-lg leading-relaxed">
              Every building begins with a dream. Our duty is to treat that dream as our own, with honest
              advice, good materials and careful workmanship.
            </blockquote>
            <p className="mt-6 font-display text-xl text-maroon">P. Ravichandran</p>
            <p>Director & Founder</p>
          </div>
        </div>
      </section>

      <section id="services" className={wrap}>
        <h2 className={title}>Our construction services</h2>
        <Cards items={services} />
      </section>

      <section className={wrap}>
        <h2 className={title}>How we work</h2>
        <Cards items={steps} />
      </section>

      <Projects />

      <section id="team" className={`${wrap} text-center`}>
        <h2 className={title}>Our team</h2>
        <p className="mt-6 font-display text-2xl">P. Ravichandran</p>
        <p>Director & Founder</p>
      </section>

      <section id="faq" className={wrap}>
        <h2 className={title}>Frequently asked questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="mt-4 rounded-lg bg-white p-4">
            <summary className="cursor-pointer font-bold text-maroon">{q}</summary>
            <p className="mt-2">{a}</p>
          </details>
        ))}
      </section>

      <Contact />
    </>
  )
}