export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-32 px-6"
      aria-label="About Cloots"
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-black/40 text-sm tracking-[0.25em] uppercase mb-4">
          About
        </p>
        <h2 className="text-black text-5xl md:text-7xl font-bold tracking-tight leading-none mb-10">
          Style that <br />
          <span className="text-black/30">finds you.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-12 text-black/60 text-lg leading-relaxed">
          <p>
            Cloots is a smart fashion discovery platform that uses machine
            learning to surface clothing and styles you&apos;ll love — before you
            even know you want them.
          </p>
          <p>
            Swipe right on looks that inspire you. Our algorithm learns your
            taste in real time, surfacing new drops from brands that match your
            aesthetic.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {FEATURES.map((f) => (
            <div key={f.title} className="border-t border-black/10 pt-8">
              <h3 className="text-black text-xl font-semibold mb-3">{f.title}</h3>
              <p className="text-black/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    title: 'Swipe to Discover',
    desc: 'Browse hundreds of curated looks in seconds with an intuitive swipe interface.',
  },
  {
    title: 'AI Style Match',
    desc: 'The more you use Cloots, the smarter it gets — personalised to your exact taste.',
  },
  {
    title: 'Shop Instantly',
    desc: 'Every item is one tap away. Discover it, love it, own it.',
  },
];
