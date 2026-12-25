import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram, Mail, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandMark } from './Motion';

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-15% 0px -55% 0px' });
    document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const close = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, []);
  return <header className="site-header" data-testid="site-header">
    <div className="nav-wrap page-width">
      <a className="brand" href="#home" aria-label="Sabib home" data-testid="brand-home"><BrandMark testId="header-avatar"/><span>Sabib</span></a>
      <span className="brand-caption mono" data-testid="brand-caption">INDEPENDENT MIND.<br/>EXCEPTIONAL CRAFT.</span>
      <div className="header-socials" aria-label="Social and email links">
        <a className="header-social-link" href="https://www.instagram.com/binary_brain.js?stkn=MXZnMjNubmJweDI0bg==" target="_blank" rel="noopener noreferrer" aria-label="Sabib on Instagram (opens in a new tab)" title="Instagram" data-testid="nav-instagram"><Instagram size={18} strokeWidth={1.6}/></a>
        <a className="header-social-link" href="mailto:sabibsarkar@gmail.com" aria-label="Gmail — email Sabib Sarkar" title="Gmail · sabibsarkar@gmail.com" data-testid="nav-gmail"><Mail size={19} strokeWidth={1.6}/></a>
      </div>
      <nav className="desktop-nav" aria-label="Main navigation">
        {[['work', 'Work'], ['about', 'About'], ['expertise', 'Expertise']].map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} data-testid={`nav-${id}`}>{label}<span className="nav-dot"/></a>)}
      </nav>
      <a className="nav-contact" href="#contact" data-testid="nav-contact">Let’s talk <ArrowUpRight size={17}/></a>
      <button className="mobile-menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} data-testid="mobile-menu-toggle">{open ? <X/> : <Menu/>}</button>
    </div>
    <AnimatePresence>{open && <motion.nav id="mobile-nav" aria-label="Mobile navigation" className="mobile-nav" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
      {['work', 'about', 'expertise', 'contact'].map((id, i) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} data-testid={`mobile-nav-${id}`}><span className="mono">0{i + 1}</span>{id}<ArrowUpRight/></a>)}
    </motion.nav>}</AnimatePresence>
  </header>;
};