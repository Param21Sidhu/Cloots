export default function HeroSection() {
  return (
    <section
      className="relative flex items-center justify-center h-screen bg-black overflow-hidden"
      aria-label="Cloots — Smart Fashion Discovery"
    >
      {/* Hidden h1 for SEO — visible to crawlers, hidden from users visually
          since the animated LogoMark above serves as the visual brand anchor */}
      <h1 className="sr-only">Cloots — Smart Fashion Discovery</h1>

      <div className="relative z-10 text-center px-6">
        <p className="text-white/50 text-sm tracking-[0.3em] uppercase mb-6">
          Introducing
        </p>

        <p className="text-white/60 text-xl md:text-2xl mt-4 max-w-lg mx-auto leading-relaxed">
          Fashion discovery through an interactive, scroll-based experience.
        </p>

        <div className="mt-12 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-white/20 animate-pulse" />
          <p className="text-white/30 text-xs tracking-widest uppercase">
            Scroll to explore
          </p>
        </div>
      </div>

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black pointer-events-none" />
    </section>
  );
}
