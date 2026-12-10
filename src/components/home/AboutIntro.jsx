import { Link } from 'react-router-dom';
import { media } from '../../data/media';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
export default function AboutIntro() {
  return <section id="about" className="rx-section rx-about-intro rx-container"><SectionHeading label="A little about me" centered>Ideas into <em>working software.</em></SectionHeading>
    <div className="rx-about-collage"><Reveal className="rx-collage-left"><img src={media.portraitCandid.src} alt="Gobikatheesh outdoors" width="750" height="1000" loading="lazy" /></Reveal>
      <div className="rx-about-center"><Reveal><p>I’m Gobikatheesh, a full stack software engineer who enjoys making complex things feel simple.</p><p>From university systems to cinema ticketing, I bring interfaces, APIs and data together to build software with purpose.</p><Link className="rx-text-link" to="/about">More about me <span aria-hidden="true">↗</span></Link></Reveal><Reveal className="rx-collage-center" delay={.1}><img src={media.portrait.src} alt="Gobikatheesh in a suit" width="900" height="1185" loading="lazy" /></Reveal></div>
      <Reveal className="rx-collage-right" delay={.15}><img src={media.portraitDetail.src} alt="Another portrait of Gobikatheesh" width="750" height="1132" loading="lazy" /></Reveal>
    </div></section>;
}
