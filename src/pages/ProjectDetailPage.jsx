import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { getProjectBySlug, projects } from '../data/portfolio';
import { media } from '../data/media';
import { ProjectVisual } from '../components/ProjectCard';
import ProjectCTA from '../components/home/ProjectCTA';
import ArrowLink from '../components/ui/ArrowLink';
import NotFoundPage from './NotFoundPage';
export default function ProjectDetailPage() {
  const project = getProjectBySlug(useParams().slug);
  if (!project) return <NotFoundPage />;
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];
  return <><section className="rx-project-hero"><ProjectVisual project={project} eager /><div className="rx-project-hero-overlay" /><div className="rx-project-hero-content rx-container"><h1>{project.title}</h1><p>{project.summary}</p></div></section>
    <div className="rx-section rx-container rx-case-layout"><aside className="rx-case-overview"><h2>Project overview</h2><p>{project.challenge}</p><dl><div><dt>My role</dt><dd>{project.role}</dd></div><div><dt>{project.organization ? 'Organization' : 'Category'}</dt><dd>{project.organization || project.category}</dd></div><div className="rx-case-period"><dt>{project.periodLabel}</dt><dd>{project.period}</dd></div></dl><ul className="rx-tags rx-tags-dark">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>{project.links.length > 0 && <div className="rx-case-links">{project.links.map(link => <ArrowLink key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</ArrowLink>)}</div>}</aside>
      <div className="rx-case-narrative"><section><h2>Key contributions</h2>{project.contributions.map(text => <p key={text}>{text}</p>)}</section><section><h2>Behind the experience</h2>{project.implementation.map(text => <p key={text}>{text}</p>)}</section><section><h2>The result</h2><p>{project.outcome}</p></section></div>
    </div>
    {project.galleryKeys.length > 0 && <section className="rx-case-gallery rx-container" aria-label="Project visuals">{project.galleryKeys.filter(key => media[key]?.src).map(key => <figure key={key}><ProjectVisual project={{ ...project, coverKey: key }} className="rx-gallery-media" /><figcaption>{project.title}</figcaption></figure>)}</section>}
    <nav className="rx-next-project rx-container" aria-label="More projects"><Link to="/project">All projects</Link><Link to={`/project/${nextProject.slug}`}>Next: {nextProject.title}<span aria-hidden="true">↗</span></Link></nav><ProjectCTA />
  </>;
}
