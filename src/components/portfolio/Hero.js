import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Asterisk } from 'lucide-react';

const SCULPTURE = `${process.env.PUBLIC_URL}/assets/hero-sculpture.jpeg`;

export const Hero = ({ profile }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rotateX = useTransform(sy, [-1, 1], [6, -6]);
  const rotateY = useTransform(sx, [-1, 1], [-9, 9]);
  const x = useTransform(sx, [-1, 1], [-15, 15]);
  const y = useTransform(sy, [-1, 1], [-12, 12]);
  const move = (e) => { if (reduced || e.pointerType === 'touch') return; const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width * 2 - 1); my.set((e.clientY - r.top) / r.height * 2 - 1); };
  return <section id="home" className="hero page-width" ref={ref} onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0); }} data-testid="hero-section">
    <motion.div className="hero-eyebrow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
      <p className="mono" data-testid="hero-name"><span className="tiny-square"/> HEY, I’M {profile.name.toUpperCase()}</p>
      <p className="mono hero-edition" data-testid="hero-edition">PORTFOLIO — VOL. 026</p>
    </motion.div>
    <div className="hero-main">
      <div className="hero-type">
        <h1 data-testid="hero-heading" aria-label="Ideas into digital reality.">
          {['IDEAS INTO', 'DIGITAL', 'REALITY.'].map((line, i) => <span className={`headline-mask headline-${i}`} key={line}><motion.span initial={reduced ? false : { y: '115%', rotate: 3 }} animate={{ y: '0%', rotate: 0 }} transition={{ duration: 1.05, delay: 0.18 + i * 0.13, ease: [0.22, 1, 0.36, 1] }}>{line}{i === 1 && <Asterisk className="hero-asterisk" strokeWidth={1}/>}</motion.span></span>)}
        </h1>
        <motion.p className="hero-role mono" data-testid="hero-role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>{profile.role}</motion.p>
      </div>
      <motion.div className="hero-art" initial={reduced ? false : { opacity: 0, scale: 0.8, rotate: -12 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
        <div className="art-orbit"/><span className="art-cross cross-top">+</span><span className="art-cross cross-bottom">+</span>
        <motion.div className="sculpture-tilt" style={reduced ? {} : { rotateX, rotateY, x, y }}><img src={SCULPTURE} className="hero-sculpture" alt="Sculptural chrome knot, where precise engineering meets expressive form" fetchPriority="high" data-testid="hero-sculpture"/></motion.div>
        <span className="art-note mono" data-testid="hero-art-caption">FORM MEETS FUNCTION<br/><span>EXPERIMENT NO. 001</span></span>
        <span className="art-coordinate mono" aria-hidden="true">[ X: 48.86° / Y: 2.35° ]</span>
      </motion.div>
    </div>
    <motion.div className="hero-bottom" initial={{ opacity: 0, y: reduced ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.7 }}>
      <p className="hero-description" data-testid="hero-description">{profile.intro}</p>
      <a href="#work" className="primary-button" data-testid="explore-work-button">Explore my work <ArrowUpRight size={20}/></a>
      <div className="hero-meta"><p className="availability mono" data-testid="hero-availability"><span className="status-dot"/>{profile.availability}</p><a href="#work" className="scroll-cue mono" data-testid="scroll-explore">SCROLL TO EXPLORE <ArrowDown size={14}/></a></div>
    </motion.div>
  </section>;
};

export const Marquee = () => <div className="marquee" data-testid="editorial-marquee"><div className="marquee-track">{[0, 1, 2, 3].map((repeat) => <div className="marquee-group" key={repeat} aria-hidden={repeat > 0}>{['THOUGHTFUL DESIGN', 'ROBUST ENGINEERING', 'MEANINGFUL EXPERIENCES'].map((text) => <span key={text}>{text}<Asterisk size={24} strokeWidth={1}/></span>)}</div>)}</div></div>;