import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ExperiencePage from './pages/ExperiencePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

export function AppRoutes() {
  return <MotionConfig reducedMotion="user"><Routes><Route element={<SiteLayout />}>
    <Route index element={<Home />} /><Route path="about" element={<AboutPage />} />
    <Route path="services" element={<ServicesPage />} /><Route path="experience" element={<ExperiencePage />} />
    <Route path="project" element={<ProjectsPage />} /><Route path="project/:slug" element={<ProjectDetailPage />} />
    <Route path="contact" element={<ContactPage />} /><Route path="*" element={<NotFoundPage />} />
  </Route></Routes></MotionConfig>;
}
export default function App() { return <BrowserRouter><AppRoutes /></BrowserRouter>; }
