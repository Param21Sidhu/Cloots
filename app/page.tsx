import HeroSection from '@/app/components/sections/HeroSection';
import AboutSection from '@/app/components/sections/AboutSection';
import FrameScroll from '@/app/components/scroll/FrameScroll';
import FloatingNav from '@/app/components/navigation/FloatingNav';
import IntroAnimation from '@/app/components/intro/IntroAnimation';

export default function Home() {
  return (
    <main>
      {/* Static hero — crawlable by search engines */}
      <HeroSection />

      {/* Canvas frame scroll animation — 600vh scroll-driven */}
      <FrameScroll />

      {/* Crawlable content sections */}
      <AboutSection />

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12 px-6 text-center pb-32">
        <p className="text-white/30 text-sm tracking-widest uppercase">
          © {new Date().getFullYear()} Cloots — Smart Fashion Discovery
        </p>
      </footer>

      {/* Fixed floating bottom nav */}
      <FloatingNav />

      {/* Intro animation — plays once per session, z-index: 9999 */}
      <IntroAnimation />
    </main>
  );
}
