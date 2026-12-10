import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import ProjectCard from '../components/ProjectCard';
import { getProjectBySlug } from '../data/portfolio';
import { media } from '../data/media';

test('a failed screenshot leaves no broken images in a case study or its shared CTA', () => {
  render(<MemoryRouter initialEntries={['/project/gynecology-ward-management']}><AppRoutes /></MemoryRouter>);
  const source = media.gynecology.src;
  const images = [...document.querySelectorAll('img')].filter(image => image.getAttribute('src') === source);
  expect(images.length).toBeGreaterThan(1);
  images.forEach(image => fireEvent.error(image));
  expect([...document.querySelectorAll('img')].filter(image => image.getAttribute('src') === source)).toHaveLength(0);
});
test('a gallery card opens its own case study, including long project titles', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter initialEntries={['/project']}><AppRoutes /></MemoryRouter>);
  const gallery = screen.getByRole('region', { name: 'All projects' });
  await user.click(within(gallery).getByRole('link', { name: /View Gynecology Ward Management/i }));
  expect(screen.getByRole('heading', { level: 1, name: /Gynecology Ward Management/i })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Key contributions' })).toBeInTheDocument();
});
test('an unavailable or failed project image is replaced with accessible artwork', () => {
  const project = getProjectBySlug('gynecology-ward-management');
  const { rerender } = render(<MemoryRouter><ProjectCard project={project} /></MemoryRouter>);
  fireEvent.error(screen.getByRole('img', { name: /interface/i }));
  expect(screen.getByRole('img', { name: /project artwork/i })).toBeInTheDocument();
  expect(document.querySelector('img[src=""]')).toBeNull();
  rerender(<MemoryRouter><ProjectCard project={{ ...project, coverKey: 'not-supplied' }} /></MemoryRouter>);
  expect(screen.getByRole('img', { name: /project artwork/i })).toBeInTheDocument();
});
test('a private project has no invented live-site or source links', () => {
  render(<MemoryRouter initialEntries={['/project/myuoj']}><AppRoutes /></MemoryRouter>);
  expect(screen.queryByRole('link', { name: 'Visit website' })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'View source' })).not.toBeInTheDocument();
  expect(screen.getByText('Role period')).toBeInTheDocument();
});
