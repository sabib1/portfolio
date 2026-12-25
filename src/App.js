import { MotionConfig } from 'framer-motion';
import { Toaster } from './components/ui/sonner';
import { defaultProfile, projects } from './data/portfolio';
import { SmoothScroll } from './components/portfolio/Motion';
import { ScrollbarEffects } from './components/portfolio/ScrollbarEffects';
import { Header } from './components/portfolio/Header';
import { Hero, Marquee } from './components/portfolio/Hero';
import { Projects } from './components/portfolio/Projects';
import { About, Expertise } from './components/portfolio/About';
import { Contact } from './components/portfolio/Contact';
import './App.css';
import './refinements.css';
import './scrollbars.css';

export default function App() {
  return <MotionConfig reducedMotion="user">
    <div className="portfolio dark">
      <SmoothScroll/>
      <ScrollbarEffects/>
      <a className="skip-link" href="#work" data-testid="skip-to-content">Skip to content</a>
      <Header/>
      <main>
        <Hero profile={defaultProfile}/>
        <Marquee/>
        <Projects projects={projects}/>
        <About profile={defaultProfile}/>
        <Expertise/>
        <Contact profile={defaultProfile}/>
      </main>
      <Toaster theme="dark" position="bottom-right" richColors/>
    </div>
  </MotionConfig>;
}