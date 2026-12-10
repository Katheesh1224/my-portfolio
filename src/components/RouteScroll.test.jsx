import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter } from 'react-router-dom';
import RouteScroll from './RouteScroll';

test('hash navigation finds its mounted destination and normal routes return to the top', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><RouteScroll /><Link to="/#project">Projects anchor</Link><Link to="/about">About route</Link><section id="project">Projects destination</section></MemoryRouter>);
  await user.click(screen.getByRole('link', { name: 'Projects anchor' }));
  await waitFor(() => expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled());
  window.scrollTo.mockClear();
  await user.click(screen.getByRole('link', { name: 'About route' }));
  await waitFor(() => expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' }));
});
