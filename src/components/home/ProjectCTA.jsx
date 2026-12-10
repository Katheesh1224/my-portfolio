import { getProjectBySlug } from '../../data/portfolio';
import { ProjectVisual } from '../ProjectCard';
import SectionHeading from '../ui/SectionHeading';
import ArrowLink from '../ui/ArrowLink';
export default function ProjectCTA() { return <section id="contact" className="rx-section rx-cta rx-container"><div className="rx-cta-top"><SectionHeading label="Let’s create something">Your next idea.<br /><em>Let’s build it.</em></SectionHeading><div><p>Have a product in mind, an interesting challenge or an opportunity to work together? Let’s start a conversation.</p><ArrowLink to="/contact">Get in touch</ArrowLink></div></div><div className="rx-cta-images" aria-hidden="true">{['personal-portfolio','gynecology-ward-management','ticketyboo'].map(slug => <div key={slug}><ProjectVisual project={getProjectBySlug(slug)} className="rx-cta-visual" /></div>)}</div></section>; }
