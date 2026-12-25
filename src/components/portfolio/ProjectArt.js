export const ProjectLogo = ({ project, context = 'card' }) => <span className={`project-logo project-logo-${project.id}`} data-testid={`${context}-logo-${project.id}`}>
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {project.id === 'auramenu' ? <>
      <rect width="5" height="5" x="3" y="3" rx="1"/>
      <rect width="5" height="5" x="16" y="3" rx="1"/>
      <rect width="5" height="5" x="3" y="16" rx="1"/>
      <path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/>
      <path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/>
      <path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/>
      <path d="M21 12v.01"/><path d="M12 21v-1"/>
    </> : <>
      <path d="M10 2h4"/>
      <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/>
      <path d="M7 14h.01"/><path d="M17 14h.01"/>
      <rect width="18" height="8" x="3" y="10" rx="2"/>
      <path d="M5 18v2"/><path d="M19 18v2"/>
    </>}
  </svg>
</span>;

export const ProjectArt = ({ project, context = 'card' }) => <div className={`project-art screenshot-art screenshot-art-${project.id}`}>
  <img className="project-screenshot" src={project.image} alt={project.imageAlt} loading="lazy" data-testid={`${context}-image-${project.id}`}/>
</div>;