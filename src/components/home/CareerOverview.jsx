import { Link } from 'react-router-dom';
import { experiences } from '../../data/portfolio';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import ArrowLink from '../ui/ArrowLink';
export default function CareerOverview() {
  return <section className="rx-section rx-light" id="experience"><div className="rx-container"><SectionHeading label="Experience">Good work grows<br /><em>with experience.</em></SectionHeading><div className="rx-career-cards">{experiences.slice(0, 3).map((item, i) => <Reveal className={`rx-career-card ${i === 0 ? 'rx-career-featured' : ''}`} key={item.id} delay={i * .08}><p className="rx-career-period">{item.period}</p><h3>{item.organization}</h3><p className="rx-career-role">{item.role}</p><ul>{item.contributions.slice(0, 2).map(text => <li key={text}>{text}</li>)}</ul><Link className="rx-text-link" to={`/project/${item.projectSlugs[0]}`}>Explore the project <span aria-hidden="true">↗</span></Link></Reveal>)}</div><div className="rx-section-action"><ArrowLink to="/experience">My full experience</ArrowLink></div></div></section>;
}
