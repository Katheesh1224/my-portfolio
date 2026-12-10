import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../data/portfolio';
const destinations = [['/', 'Home'], ['/about', 'About'], ['/services', 'Expertise'], ['/project', 'Projects'], ['/experience', 'Experience']];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const trigger = useRef(null), dialog = useRef(null);
  const location = useLocation();
  useEffect(() => { setOpen(false); }, [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const triggerElement = trigger.current;
    const root = document.getElementById('root');
    const previousInert = root?.inert;
    document.body.style.overflow = 'hidden';
    if (root) root.inert = true;
    dialog.current?.querySelector('button').focus();
    function trap(event) {
      if (event.key === 'Escape') { event.preventDefault(); setOpen(false); }
      if (event.key !== 'Tab') return;
      const nodes = dialog.current?.querySelectorAll('button, a[href]');
      if (!nodes?.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    document.addEventListener('keydown', trap);
    return () => {
      document.body.style.overflow = previousOverflow;
      if (root) root.inert = previousInert;
      document.removeEventListener('keydown', trap);
      triggerElement?.focus();
    };
  }, [open]);
  return <>
    <header className="rx-header"><Link className="rx-wordmark" to="/" aria-label="Gobikatheesh home">GOBI<span>K.</span></Link>
      <nav className="rx-desktop-nav" aria-label="Primary navigation">{destinations.map(([to,label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}</nav>
      <button ref={trigger} className="rx-menu-button" aria-label="Open menu" aria-expanded={open} aria-controls="rx-site-menu" onClick={() => setOpen(true)}><span /><span /><span /></button>
    </header>
    {open && createPortal(<div className="rx-menu-backdrop" onClick={event => { if (event.target === event.currentTarget) setOpen(false); }}>
      <div id="rx-site-menu" ref={dialog} className="rx-menu" role="dialog" aria-modal="true" aria-label="Site menu">
        <div className="rx-menu-top"><span className="rx-wordmark">GOBI</span><button className="rx-menu-close" aria-label="Close menu" onClick={() => setOpen(false)}><span aria-hidden="true">×</span> Close</button></div>
        <nav aria-label="Expanded navigation">{[...destinations, ['/contact','Contact']].map(([to,label]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">↗</span></Link>)}</nav>
        <div className="rx-menu-bottom"><a href={`mailto:${profile.email}`}>{profile.email}</a><a href={profile.resumeUrl} target="_blank" rel="noreferrer">Download CV</a></div>
      </div>
    </div>, document.body)}
  </>;
}
