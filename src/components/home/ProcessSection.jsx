import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getProjectBySlug } from '../../data/portfolio';
import { ProjectVisual } from '../ProjectCard';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
const steps = [
  ['Understand & architect', 'Start with the people, the workflow and the data. Turn requirements into clear technical decisions.'],
  ['Build & integrate', 'Connect purposeful interfaces with dependable APIs, protected workflows and a well-structured data model.'],
  ['Deploy & improve', 'Deliver with consistent builds, test the real workflows and keep improving what people use.'],
];
export default function ProcessSection() {
  const target = useRef(null), reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [.83, 1]);
  return <section ref={target} className="rx-section rx-light rx-process"><div className="rx-container"><SectionHeading label="How I work">A clear process for<br /><em>thoughtful software.</em></SectionHeading><div className="rx-process-steps">{steps.map(([title, description], i) => <Reveal key={title} delay={i * .08}><span className="rx-step-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></Reveal>)}</div>
    <motion.div className="rx-process-media rx-parallax" style={reduced ? undefined : { scale }}><ProjectVisual project={getProjectBySlug('ticketyboo')} className="rx-process-visual" /><div className="rx-media-caption"><span>From an idea to a working product.</span><span>Design · Development · Delivery</span></div></motion.div></div></section>;
}
