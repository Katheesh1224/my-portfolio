import PageIntro from '../components/PageIntro';
import { Link } from 'react-router-dom';
import { projects, featuredProjectSlugs, getProjectBySlug } from '../data/portfolio';
import ProjectCard, { ProjectVisual } from '../components/ProjectCard';
import Carousel from '../components/ui/Carousel';
import Reveal from '../components/ui/Reveal';
import ProjectCTA from '../components/home/ProjectCTA';
const featured = featuredProjectSlugs.map(getProjectBySlug);
export default function ProjectsPage() { return <><PageIntro title="Selected work" description="Real problems. Thoughtful software. A selection of the products and systems I have helped bring to life." /><div className="rx-container rx-featured-projects"><Carousel items={featured} label="Featured projects" renderItem={project => <Link className="rx-featured-project" to={`/project/${project.slug}`} aria-label={`View featured ${project.title}`}><ProjectVisual project={project} eager /><div><h2>{project.title}</h2><p>{project.category}</p></div></Link>} /></div><section className="rx-section rx-container" aria-labelledby="rx-all-projects"><h2 id="rx-all-projects" className="rx-visually-hidden">All projects</h2><div className="rx-project-gallery">{projects.map((project,index) => <Reveal key={project.slug} delay={(index % 2) * .1}><ProjectCard project={project} /></Reveal>)}</div></section><ProjectCTA /></>; }
