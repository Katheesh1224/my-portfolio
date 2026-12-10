import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { profile } from '../data/portfolio';

test.each([
  ['/about/', 'About me', '/about'],
  ['/project/ticketyboo/extra', 'Page not found', '/project/ticketyboo/extra'],
  ['/project/ticketyboo/', 'TicketyBoo', '/project/ticketyboo'],
])('metadata matches the rendered route at %s', (path, title, canonical) => {
  render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);
  expect(document.title).toContain(title);
  expect(document.querySelector('link[rel="canonical"]').href).toBe(profile.canonicalBase + canonical);
});

test('primary routes describe their own content', () => {
  const descriptions = ['/about', '/services', '/experience', '/project', '/contact'].map(path => {
    const view = render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);
    const description = document.querySelector('meta[name="description"]').content;
    view.unmount();
    return description;
  });
  expect(new Set(descriptions).size).toBe(descriptions.length);
});
