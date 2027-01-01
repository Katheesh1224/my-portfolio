import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getProjectBySlug } from '../data/portfolio';
import ProjectCard from './ProjectCard';
import Reveal from './ui/Reveal';
import Carousel from './ui/Carousel';
import SectionHeading from './ui/SectionHeading';
import ArrowLink from './ui/ArrowLink';
export default function ProjectShowcase({ slugs }) {
  const target = useRef(null), reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end start'] });
  const leftY = useTransform(scrollYProgress, [0, 1], [35, -100]);
  const rightY = useTransform(scrollYProgress, [0, 1], [100, -50]);
  const selected = slugs.map(getProjectBySlug).filter(Boolean);
  return <section ref={target} id="project" className="rx-section rx-showcase rx-container"><SectionHeading label="Selected projects" centered>Where ideas become<br /><em>real-world products.</em></SectionHeading>
    <div className="rx-showcase-grid rx-desktop-only">{[0,1].map(column => <motion.div className={`rx-showcase-column rx-showcase-column-${column}`} key={column} style={reduced ? undefined : { y: column ? rightY : leftY }}>{selected.filter((_,index) => index % 2 === column).map(project => <Reveal key={project.slug}><ProjectCard project={project} /></Reveal>)}</motion.div>)}</div>
    <div className="rx-mobile-only"><Carousel items={selected}
      renderSizer={project => (
        <article className="rx-project-card rx-project-size">
          <div className="rx-project-card-image"><div className="rx-project-media" /></div>
          <h3>{project.title}</h3>
          <p>{project.category}</p>
        </article>
      )} label="Selected projects" renderItem={project => <ProjectCard project={project} />} /></div><div className="rx-section-action"><ArrowLink to="/project">Explore all projects</ArrowLink></div>
  </section>;
}
