import PageIntro from '../components/PageIntro';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ProjectCTA from '../components/home/ProjectCTA';
export default function ExperiencePage() { return <><PageIntro title="Experience" description="From engineering intern to product founder. Building useful software across cinema, education and retail." /><section className="rx-light rx-section"><div className="rx-container"><ExperienceTimeline /></div></section><ProjectCTA /></>; }
