import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export const Reveal = ({ children, className = '', delay = 0, ...props }) => {
  const reduced = useReducedMotion();
  return <motion.div initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-35px' }} transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }} className={className} {...props}>{children}</motion.div>;
};

export const SmoothScroll = () => {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -95 }, autoRaf: true, prevent: (node) => node.hasAttribute('data-lenis-prevent') });
    return () => lenis.destroy();
  }, [reduced]);
  return null;
};

export const SectionLabel = ({ number, children, id }) => <p className="section-label mono" data-testid={`${id}-section-label`}><span className="section-plus">+</span> {number} / {children}</p>;

export const BrandMark = ({ className = '', testId }) => <img className={`brand-avatar ${className}`} src={`${process.env.PUBLIC_URL}/sabib-avatar.png`} alt="" width="42" height="42" data-testid={testId}/>;