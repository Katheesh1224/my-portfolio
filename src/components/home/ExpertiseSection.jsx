import { capabilities } from '../../data/portfolio';
import SectionHeading from '../ui/SectionHeading';
import Accordion from '../ui/Accordion';
import CapabilityArt from '../ui/CapabilityArt';
export function CapabilityContent({ item }) { return <div className="rx-capability-content"><div><p>{item.summary}</p><ul className="rx-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div><CapabilityArt variant={item.illustrationKey} /></div>; }
export default function ExpertiseSection() {
  return <section className="rx-section rx-light"><div className="rx-container"><SectionHeading label="Expertise">Your idea.<br /><em>Built end to end.</em></SectionHeading><Accordion idPrefix="home-expertise" items={capabilities.map(item => ({ id: item.id, title: item.title, content: <CapabilityContent item={item} /> }))} /></div></section>;
}
