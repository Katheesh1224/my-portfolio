import Hero from '../components/home/Hero';
import AboutIntro from '../components/home/AboutIntro';
import ExpertiseSection from '../components/home/ExpertiseSection';
import ProcessSection from '../components/home/ProcessSection';
import EngineeringStrengths from '../components/home/EngineeringStrengths';
import CareerOverview from '../components/home/CareerOverview';
import DevelopmentSection from '../components/home/DevelopmentSection';
import ProjectCTA from '../components/home/ProjectCTA';
import SectionHeading from '../components/ui/SectionHeading';
import Accordion from '../components/ui/Accordion';
import { faqs, homeProjectSlugs } from '../data/portfolio';
import ProjectShowcase from '../components/ProjectShowcase';
export default function Home() { return <><Hero /><AboutIntro /><ExpertiseSection /><ProjectShowcase slugs={homeProjectSlugs} /><ProcessSection /><EngineeringStrengths /><section className="rx-section rx-container rx-faq"><SectionHeading label="FAQ" centered>A few things you<br /><em>might be wondering.</em></SectionHeading><Accordion idPrefix="home-faq" items={faqs.map(item => ({ id: item.id, title: item.question, content: <p>{item.answer}</p> }))} /></section><CareerOverview /><DevelopmentSection /><ProjectCTA /></>; }
