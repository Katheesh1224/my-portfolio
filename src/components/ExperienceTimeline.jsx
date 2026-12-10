import { Link } from 'react-router-dom';
import { experiences } from '../data/portfolio';
import Reveal from './ui/Reveal';
import { ArrowIcon } from './ui/Icons';
export default function ExperienceTimeline({ items = experiences }) {
  return <div className="rx-experience-timeline">{items.map((item, index) => <Reveal key={item.id}><article className={`rx-experience-entry ${items[index + 1]?.organization === item.organization ? 'rx-career-connected' : ''} ${items[index - 1]?.organization === item.organization ? 'rx-career-continuation' : ''}`} aria-label={`${item.role} at ${item.organization}`}>
    <div className="rx-experience-date"><span className="rx-timeline-dot" aria-hidden="true" /><p>{item.period}</p><span>{item.organization}</span></div>
    <div className="rx-experience-description">{items[index + 1]?.organization === item.organization && <p className="rx-career-progression">Career progression at {item.organization}</p>}<h2>{item.role}</h2><ul>{item.contributions.map(text => <li key={text}>{text}</li>)}</ul>{item.projectSlugs.map(slug => <Link key={slug} to={`/project/${slug}`} className="rx-text-link">Explore {slug === 'ticketyboo' ? 'TicketyBoo' : slug === 'myuoj' ? 'MyUOJ' : 'VELX-POS'}<ArrowIcon diagonal /></Link>)}</div>
  </article></Reveal>)}</div>;
}
