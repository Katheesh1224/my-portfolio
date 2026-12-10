import SectionHeading from '../ui/SectionHeading';
import CapabilityArt from '../ui/CapabilityArt';
import Reveal from '../ui/Reveal';
import { StarIcon } from '../ui/Icons';
export default function EngineeringStrengths() {
  return <section className="rx-section rx-light rx-strengths"><div className="rx-container"><SectionHeading label="What I bring">More than interfaces.<br /><em>The systems behind them.</em></SectionHeading><div className="rx-strength-grid">
    <Reveal className="rx-strength-card rx-strength-large"><h3>Connected thinking.<br />Lasting foundations.</h3><ul><li><StarIcon />Clear service boundaries</li><li><StarIcon />Relational data modeling</li><li><StarIcon />Maintainable architecture</li><li><StarIcon />Role-based access</li></ul><CapabilityArt variant="security" /></Reveal>
    <Reveal className="rx-strength-card rx-strength-red" delay={.08}><p>From first commit to delivery</p><h3>Product<br />ownership.</h3><div className="rx-orbit-mark" aria-hidden="true"><StarIcon /></div><p>Founder and independent developer of TicketyBoo.</p></Reveal>
    <Reveal className="rx-strength-card rx-strength-dark"><h3>Integrity in<br />every transaction.</h3><p>Redis seat locking, booking validation and payment idempotency in a real cinema product.</p><div className="rx-strength-symbol" aria-hidden="true">↳</div></Reveal>
    <Reveal className="rx-strength-card rx-strength-small"><CapabilityArt variant="services" /><h3>Built. Shipped.<br />Continuously improved.</h3><p>Docker and GitHub Actions connect development with consistent delivery.</p></Reveal>
  </div></div></section>;
}
