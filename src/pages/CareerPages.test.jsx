import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
test('a career project link reaches its own case study', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter initialEntries={['/experience']}><AppRoutes /></MemoryRouter>);
  const ticketybooRole = screen.getByRole('article', { name: /Founder.*TicketyBoo/i });
  await user.click(within(ticketybooRole).getByRole('link', { name: /Explore TicketyBoo/i }));
  expect(screen.getByRole('heading', { level: 1, name: 'TicketyBoo' })).toBeVisible();
});
test('career progression keeps internship and engineering contributions independently accessible', () => {
  render(<MemoryRouter initialEntries={['/experience']}><AppRoutes /></MemoryRouter>);
  expect(screen.getByRole('article', { name: /^Software Engineer.*Velxgen/i })).toBeVisible();
  expect(screen.getByRole('article', { name: /^Intern Software Engineer.*Velxgen/i })).toBeVisible();
});
test('education distinguishes the study period from the graduation date', () => {
  render(<MemoryRouter initialEntries={['/about']}><AppRoutes /></MemoryRouter>);
  const education = screen.getByRole('region', { name: 'Education' });
  expect(within(education).getByText(/Study period/)).toBeInTheDocument();
  expect(within(education).getByText(/Graduated/)).toBeInTheDocument();
});
