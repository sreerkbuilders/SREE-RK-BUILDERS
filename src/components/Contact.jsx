// Add the company WhatsApp number with country code, e.g. '919876543210'
const WHATSAPP = ''
const EMAIL = 'info@sreerkbuilders.in'
const ADDRESS = '8/300, Aathiparasakthi Nagar, Parpakulam Village, Krishnapuram, Tirunelveli 627011'

const input = 'w-full rounded-md border border-cream/40 bg-white p-3 text-maroon-dark'

export default function Contact() {
  function send(e) {
    e.preventDefault()
    const { name, phone, message } = Object.fromEntries(new FormData(e.target))
    const text = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\n${message}`)
    window.location.href = WHATSAPP
      ? `https://wa.me/${WHATSAPP}?text=${text}`
      : `mailto:${EMAIL}?subject=Website enquiry&body=${text}`
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-maroon px-4 py-16 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl text-gold sm:text-4xl">Contact us</h2>
          <p className="mt-4">{ADDRESS}</p>
          <iframe
            title="Office location"
            loading="lazy"
            className="mt-6 h-64 w-full rounded-lg border-0"
            src={`https://maps.google.com/maps?q=${encodeURIComponent('Krishnapuram, Tirunelveli 627011')}&output=embed`}
          />
        </div>
        <form onSubmit={send} className="space-y-3">
          <input name="name" placeholder="Your name" required className={input} />
          <input name="phone" type="tel" placeholder="Phone number" required className={input} />
          <textarea name="message" placeholder="Tell us about your project" rows="5" required className={input} />
          <button className="rounded-md bg-gold px-6 py-3 font-bold text-maroon-dark">
            {WHATSAPP ? 'Send on WhatsApp' : 'Send by email'}
          </button>
        </form>
      </div>
    </section>
  )
}
