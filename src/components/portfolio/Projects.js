import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../ui/dialog';
import { Reveal, SectionLabel } from './Motion';
import { ProjectArt, ProjectLogo } from './ProjectArt';

export const Projects = ({ projects }) => {
  const [filter, setFilter] = useState('All work');
  const [selected, setSelected] = useState(null);
  const filters = ['All work', ...new Set(projects.map((p) => p.category))];
  const visible = projects.filter((p) => filter === 'All work' || p.category === filter);
  return <section className="work-section page-width section-space" id="work" data-testid="work-section">
    <Reveal>
      <SectionLabel number="01" id="work">SELECTED WORK</SectionLabel>
      <div className="section-heading-row">
        <h2 className="display-heading" data-testid="work-heading">A few things<br/>I’ve put into the world<span className="muted-dot">.</span></h2>
        <p className="section-aside" data-testid="work-description">Different challenges. Same attention to detail.<br/>A selection of ideas, built to work beautifully.</p>
      </div>
    </Reveal>
    <Reveal className="project-filter-row">
      <div className="project-filters" aria-label="Filter projects">{filters.map((label) => <button key={label} onClick={() => setFilter(label)} className={filter === label ? 'selected' : ''} aria-pressed={filter === label} data-testid={`filter-${label.toLowerCase().replaceAll(' ', '-')}`}>{label}{label === 'All work' && <span>{String(projects.length).padStart(2, '0')}</span>}</button>)}</div>
      <span className="mono project-count" data-testid="project-count">{String(visible.length).padStart(2, '0')} {visible.length === 1 ? 'PROJECT' : 'PROJECTS'}</span>
    </Reveal>
    <motion.div layout className="project-grid">
      <AnimatePresence mode="popLayout">{visible.map((p, i) => <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, delay: i * 0.06 }} className={`project-card project-${p.id}`} key={p.id} data-testid={`project-${p.id}`}>
        <button className="project-image-button" onClick={() => setSelected(p)} aria-label={`View ${p.name} case study`} data-testid={`open-project-${p.id}`}>
          <ProjectArt project={p}/><span className="project-open-icon"><ArrowUpRight size={23}/></span><span className="case-study-pill">Explore project <ArrowUpRight size={15}/></span>
        </button>
        <div className="project-info">
          <div>
            <div className="project-title-line"><span className="mono project-number">/{p.number}</span><h3 className="project-name" data-testid={`project-title-${p.id}`}><ProjectLogo project={p}/>{p.name}</h3><span className="project-type" data-testid={`project-type-${p.id}`}>{p.type}</span></div>
            <p data-testid={`project-tagline-${p.id}`}>{p.tagline}</p>
          </div>
          <button className="project-detail-arrow" onClick={() => setSelected(p)} aria-label={`Read about ${p.name}`} data-testid={`project-details-${p.id}`}><ArrowUpRight/></button>
        </div>
        <div className="project-tags" data-testid={`project-tags-${p.id}`}>{p.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </motion.article>)}</AnimatePresence>
    </motion.div>
    <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
      <DialogContent className="portfolio-modal project-modal" data-lenis-prevent data-testid="project-modal">{selected && <>
        <span className="modal-eyebrow mono" data-testid="project-modal-category">{selected.category} / PROJECT OVERVIEW</span>
        <DialogTitle className="modal-title project-name" data-testid="project-modal-title"><ProjectLogo project={selected} context="modal"/>{selected.name}</DialogTitle>
        <DialogDescription className="modal-description" data-testid="project-modal-description">{selected.description}</DialogDescription>
        <ProjectArt project={selected} context="modal"/>
        <div className="project-modal-columns">
          <div><h4 data-testid="project-challenge-title">The challenge</h4><p data-testid="project-challenge">{selected.challenge}</p></div>
          <div><h4 data-testid="project-solution-title">The approach</h4><p data-testid="project-solution">{selected.solution}</p></div>
        </div>
        <div className="modal-features" data-testid="project-features">{selected.features.map((feature) => <span key={feature}><Check size={15}/>{feature}</span>)}</div>
        <div className="project-tags modal-tags" data-testid="project-modal-tags">{selected.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="modal-actions">
          {selected.liveUrl && <a className="primary-button modal-cta" href={selected.liveUrl} target="_blank" rel="noopener noreferrer" data-testid="project-live-cta">View Live Project <ArrowUpRight size={17}/></a>}
          <a className="primary-button modal-cta" href="#contact" onClick={() => setSelected(null)} data-testid="project-contact-cta">Let’s build something like this <ArrowRight size={17}/></a>
        </div>
      </>}</DialogContent>
    </Dialog>
  </section>;
};