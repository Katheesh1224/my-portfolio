import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from './App';

test.each([
  ['/', /gobikatheesh/i], ['/about', /about me/i], ['/services', /expertise/i],
  ['/experience', /experience/i], ['/project', /selected work/i], ['/contact', /let.s work together/i],
  ['/project/ticketyboo', /ticketyboo/i], ['/project/myuoj', /myuoj/i], ['/project/velx-pos', /velx-pos/i],
  ['/project/gynecology-ward-management', /gynecology/i], ['/project/appointment-booking', /appointment/i],
  ['/project/complaint-management', /complaint/i], ['/project/personal-portfolio', /personal portfolio/i],
  ['/project/unknown', /page not found/i], ['/unknown', /page not found/i],
])('renders the correct destination for %s', (route, heading) => {
  render(<MemoryRouter initialEntries={[route]}><AppRoutes /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
});
