import { matchPath, Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import RouteScroll from './RouteScroll';
import PageMeta from './PageMeta';
import { getProjectBySlug, profile } from '../data/portfolio';
const pages = {
  '/': ['Full Stack Software Engineer', profile.summary],
  '/about': ['About me', 'Meet Gobikatheesh Karunakaran: a full stack software engineer building thoughtful interfaces and dependable systems.'],
  '/services': ['Expertise', 'Explore my expertise in frontend development, backend systems, databases and software delivery.'],
  '/experience': ['Experience', 'My engineering experience at TicketyBoo, the University of Jaffna and Velxgen, alongside education and professional development.'],
  '/project': ['Selected work', 'Explore seven software projects across cinema booking, university administration, retail, healthcare and more.'],
  '/contact': ['Contact', 'Get in touch with Gobikatheesh Karunakaran to discuss a product, engineering challenge or opportunity to work together.'],
};
export default function SiteLayout() {
  const { pathname } = useLocation();
  const pagePath = Object.keys(pages).find(path => matchPath({ path, end: true }, pathname));
  const projectMatch = matchPath({ path: '/project/:slug', end: true }, pathname);
  const project = projectMatch ? getProjectBySlug(projectMatch.params.slug) : null;
  const [title, description] = project ? [project.title, project.summary] : pages[pagePath] || ['Page not found', 'This page could not be found. Explore my work or get in touch.'];
  const canonicalPath = project ? `/project/${project.slug}` : pagePath || pathname;
  return <div className={`rx-site ${pathname === '/' ? 'rx-is-home' : ''}`}>
    <PageMeta title={title} description={description} path={canonicalPath} />
    <a className="rx-skip" href="#main-content">Skip to content</a><RouteScroll /><Navbar />
    <main id="main-content" tabIndex={-1}><Outlet /></main><Footer />
  </div>;
}
