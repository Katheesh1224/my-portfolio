import { Link } from 'react-router-dom';
import { professionalDevelopment } from '../../data/portfolio';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Carousel from '../ui/Carousel';
import { StarIcon } from '../ui/Icons';
export function DevelopmentCard({ item, index = 0 }) { return <article className={`rx-development-card ${index % 3 === 1 ? 'rx-card-dark' : ''}`}><div className="rx-development-card-top"><StarIcon /><span>{item.year}</span></div><h3>{item.title}</h3><p>{item.subject}</p><div className="rx-development-provider">{item.providers.join(' · ')}</div></article>; }
export default function DevelopmentSection() {
  const highlights = professionalDevelopment.slice(0, 4);
  return <section className="rx-section rx-light rx-development"><div className="rx-container"><SectionHeading label="Professional development" centered>Always curious.<br /><em>Always learning.</em></SectionHeading><div className="rx-development-grid rx-desktop-only">{highlights.map((item, index) => <Reveal key={item.id} delay={index * .07}><DevelopmentCard item={item} index={index} /></Reveal>)}</div><div className="rx-mobile-only"><Carousel items={highlights} renderSizer={(item, position) => <DevelopmentCard item={item} index={position} />} label="Professional development" renderItem={item => <DevelopmentCard item={item} index={highlights.indexOf(item)} />} /></div><div className="rx-section-action"><Link className="rx-text-link" to="/about#development">Explore all professional development <span aria-hidden="true">↗</span></Link></div></div></section>;
}
