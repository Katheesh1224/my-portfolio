import { useState } from 'react';
import { Link } from 'react-router-dom';
import { media } from '../data/media';
import ProjectArtwork from './ProjectArtwork';
import { ArrowIcon } from './ui/Icons';
export function ProjectVisual({ project, className = '', eager = false }) {
  const item = media[project.coverKey];
  const [failedSource, setFailedSource] = useState(null);
  return <div className={`rx-project-media rx-media-${project.slug} ${className}`}>{item?.src && failedSource !== item.src ? <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading={eager ? 'eager' : 'lazy'} onError={() => setFailedSource(item.src)} /> : <ProjectArtwork project={project} />}</div>;
}
export default function ProjectCard({ project }) {
  return <article className="rx-project-card"><Link to={`/project/${project.slug}`} aria-label={`View ${project.title}`}><div className="rx-project-card-image"><ProjectVisual project={project} /><span className="rx-project-open"><ArrowIcon diagonal /></span></div><h3>{project.title}</h3><p>{project.category}</p></Link></article>;
}
