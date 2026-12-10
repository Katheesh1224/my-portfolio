import { Link } from 'react-router-dom';
import { profile } from '../data/portfolio';
export default function Footer() {
  return <footer className="rx-footer rx-container"><div className="rx-footer-main">
    <div><Link className="rx-footer-brand" to="/">GOBIKATHEESH</Link><p>{profile.title}<br />Thoughtful interfaces. Dependable systems.</p></div>
    <div><h2>Start a conversation</h2><a className="rx-footer-email" href={`mailto:${profile.email}`}>{profile.email}</a><p>{profile.location}</p></div>
    <div><h2>Find me online</h2><a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a><a href={profile.resumeUrl} target="_blank" rel="noreferrer">Download CV</a></div>
  </div><div className="rx-footer-bottom"><p>© {new Date().getFullYear()} {profile.name}</p><nav aria-label="Footer navigation"><Link to="/about">About</Link><Link to="/project">Projects</Link><Link to="/experience">Experience</Link><Link to="/contact">Contact</Link></nav><a href="#main-content">Back to top ↑</a></div></footer>;
}
