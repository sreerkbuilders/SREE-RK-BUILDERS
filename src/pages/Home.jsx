import { useState } from 'react'
import Projects from '../components/Projects.jsx'
import Contact from '../components/Contact.jsx'

const features = ['Expertise & Experience', 'Quality Construction', 'On-Time Delivery', 'Customer Satisfaction']

const services = [
  ['Residential Construction', 'Independent houses and villas, from foundation to handover.'],
  ['Commercial Construction', 'Shops, offices and institutional buildings.'],
  ['Renovation & Remodeling', 'Fresh layouts and repairs for existing spaces.'],
  ['Architectural Planning', 'Floor plans and elevations that fit your plot and budget.'],
  ['Structural Design', 'Safe, efficient structural drawings for your building.'],
  ['Interior Works', 'Kitchens, wardrobes, ceilings and finishing.'],
]

// Add real people here. Put their photos in public/ and set the file name.
const team = [
  { name: 'P. Ravichandran', role: 'Director & Founder', photo: '/director.jpg' },
]

function Photo({ src, name, className }) {
  const [missing, setMissing] = useState(false)
  if (missing)
    return (
      <div className={`${className} grid place-items-center bg-maroon font-display text-5xl text-gold`}>
        {name.replace('P. ', '')[0]}
      </div>
    )
  return <img src={src} alt={name} onError={() => setMissing(true)} className={`${className} object-cover`} />
}

const wrap = 'mx-auto max-w-7xl px-4 py-16 sm:py-20'
const title = 'text-3xl text-maroon sm:text-4xl'

export default function Home() {
  return (
    <>
      {/* Hero: add your best building photo as public/hero.jpg */}
      <section
        id="home"
        className="scroll-mt-20 bg-maroon-dark bg-cover bg-center text-cream"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(74,7,7,.95), rgba(74,7,7,.35)), url('/hero.jpg')" }}
      >
        <div className="mx-auto flex min-h-[75svh] max-w-7xl flex-col justify-center px-4 py-16">
          <h1 className="max-w-3xl text-4xl leading-tight text-gold sm:text-6xl lg:text-7xl">
            Where Dreams Become Landmarks.
          </h1>
          <p className="mt-5 max-w-xl text-lg">With a commitment to quality and innovation, we build a better tomorrow.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="rounded-md bg-gold px-6 py-3 font-bold text-maroon-dark">Explore our projects</a>
            <a href="#contact" className="rounded-md border-2 border-gold px-6 py-3 font-bold text-gold">Get a quote</a>
          </div>
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-px border-y-2 border-gold bg-gold/40 text-center font-bold text-gold lg:grid-cols-4">
        {features.map((f) => (
          <li key={f} className="bg-maroon px-3 py-6">{f}</li>
        ))}
      </ul>

      <section id="about" className={`${wrap} scroll-mt-20`}>
        <h2 className={title}>Crafting excellence in every project</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Sree RK Builders is a construction company in Tirunelveli, delivering residential, commercial
          and institutional spaces with innovation and integrity.
        </p>
      </section>

      <section className="bg-white">
        <div className={`${wrap} grid items-center gap-10 md:grid-cols-[320px_1fr]`}>
          <Photo src="/director.jpg" name="P. Ravichandran" className="mx-auto aspect-4/5 w-full max-w-xs rounded-t-full border-4 border-gold" />
          <div>
            <h2 className={title}>Director’s message</h2>
            {/* Draft: replace with the Director's own approved words */}
            <blockquote className="mt-5 space-y-4 text-lg leading-relaxed">
              <p>Every building begins with a family’s or a business’s dream. Our duty is to treat that dream as our own.</p>
              <p>We promise honest advice, good materials and careful workmanship, so that what we build serves you for generations.</p>
            </blockquote>
            <p className="mt-6 font-display text-xl text-maroon">P. Ravichandran</p>
            <p>Director & Founder</p>
          </div>
        </div>
      </section>

      <section id="services" className={`${wrap} scroll-mt-20`}>
        <h2 className={title}>What we offer</h2>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(([name, text]) => (
            <li key={name} className="border-t-2 border-gold py-5">
              <h3 className="text-xl text-maroon">{name}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Projects />

      <section id="team" className="scroll-mt-20 bg-white">
        <div className={wrap}>
          <h2 className={title}>Our team</h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-8 sm:justify-start">
            {team.map((m) => (
              <li key={m.name} className="w-52 text-center">
                <Photo src={m.photo} name={m.name} className="aspect-square w-full rounded-lg" />
                <h3 className="mt-3 text-lg text-maroon">{m.name}</h3>
                <p>{m.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact />
    </>
  )
}
