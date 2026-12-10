import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
export default function NotFoundPage() { return <><PageIntro title="Page not found" description="This page may have moved. There is still plenty to explore." /><div className="rx-container rx-not-found"><span aria-hidden="true">404</span><Link to="/">Back to home</Link><Link to="/project">Explore projects</Link></div></>; }
