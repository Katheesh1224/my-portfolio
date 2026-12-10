import PageIntro from '../components/PageIntro';
import { capabilities } from '../data/portfolio';
import { CapabilityContent } from '../components/home/ExpertiseSection';
import ProjectCTA from '../components/home/ProjectCTA';
import Reveal from '../components/ui/Reveal';
export default function ServicesPage() { return <><PageIntro title="Expertise" description="From the first interaction to the services behind it. A connected approach to building useful, maintainable software." /><div className="rx-light rx-section"><div className="rx-container rx-services-list">{capabilities.map(item => <Reveal key={item.id} className="rx-service-panel"><h2>{item.title}</h2><CapabilityContent item={item} /></Reveal>)}</div></div><ProjectCTA /></>; }
