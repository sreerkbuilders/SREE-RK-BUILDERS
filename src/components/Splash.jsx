export default function Splash({ onDone }) {
  return (
    <div
      className="splash fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-cream px-6 text-center"
      onClick={onDone}
      onAnimationEnd={(e) => e.animationName === 'splash-out' && onDone()}
    >
      <img src="/logo.png" alt="Sree RK Builders" className="splash-logo max-h-[55svh] w-64 object-contain sm:w-80" />
      <div className="splash-line h-0.5 w-48 bg-gold" />
      <p className="splash-quote font-display text-xl italic text-maroon sm:text-3xl">
        Where Dreams Become Landmarks.
      </p>
    </div>
  )
}
