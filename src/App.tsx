import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { GitHubActivity } from './components/GitHubActivity';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07090b] text-[#e6edf3]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-emerald-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#06110c]"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Journey />
          <GitHubActivity />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
