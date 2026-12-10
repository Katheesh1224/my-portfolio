import { StarIcon } from './Icons';
import Reveal from './Reveal';
export default function SectionHeading({ label, children, centered = false, className = '' }) {
  return <Reveal className={`rx-section-heading ${centered ? 'rx-centered' : ''} ${className}`}><p className="rx-section-label"><StarIcon />{label}</p><h2>{children}</h2></Reveal>;
}
