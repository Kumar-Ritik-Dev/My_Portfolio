import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import ContactFooter from './components/ContactFooter';
import KeyboardBackground3D from './components/KeyboardBackground3D';
import useSmoothScroll from './hooks/useSmoothScroll';

export default function App() {
  useSmoothScroll();

  return (
    <div className="relative min-h-screen bg-[#0A0C10] text-[#F3F4F6]">
      {/* Interactive 3D Mechanical Keyboard Scene */}
      <KeyboardBackground3D />

      {/* Subtle atmospheric vignette for text legibility over 3D geometry */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-gradient-to-b from-[#0A0C10]/30 via-[#0A0C10]/15 to-[#0A0C10]/65"
        aria-hidden="true"
      />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Timeline />
      </main>
      <div className="relative z-10">
        <ContactFooter />
      </div>
    </div>
  );
}
