import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../../data/portfolio';
import { media } from '../../data/media';
import { finishRevealOnFocus } from '../ui/Reveal';
import ArrowLink from '../ui/ArrowLink';
export default function Hero() {
  const reduced = useReducedMotion();
  return <section className="rx-hero" id="home"><div className="rx-hero-glow" aria-hidden="true" /><div className="rx-hero-arc" aria-hidden="true" />
    <motion.img className="rx-hero-portrait" src={media.hero.src} alt={media.hero.alt} width="1093" height="1439" fetchpriority="high" initial={reduced ? false : { opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [.22, 1, .36, 1] }} />
    <div className="rx-hero-content rx-container"><motion.div onFocusCapture={finishRevealOnFocus} initial={reduced ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .15 }}><p>{profile.summary}</p><ArrowLink to="/project">View projects</ArrowLink></motion.div></div>
    <div className="rx-hero-title rx-container"><h1>{profile.shortName}</h1><div className="rx-hero-caption"><span>{profile.title}</span><span>Based in Sri Lanka</span></div></div>
  </section>;
}
