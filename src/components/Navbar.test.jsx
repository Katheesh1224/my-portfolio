import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

test('menu supports focus entry, tab wrapping, Escape and focus restoration', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><Navbar /></MemoryRouter>);
  const trigger = screen.getByRole('button', { name: 'Open menu' });
  trigger.focus();
  await user.keyboard('{Enter}');
  const dialog = screen.getByRole('dialog', { name: 'Site menu' });
  const close = within(dialog).getByRole('button', { name: 'Close menu' });
  expect(close).toHaveFocus();
  await user.tab({ shift: true });
  expect(within(dialog).getByRole('link', { name: 'Download CV' })).toHaveFocus();
  await user.tab();
  expect(close).toHaveFocus();
  await user.keyboard('{Escape}');
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
  expect(document.body.style.overflow).not.toBe('hidden');
});

test('following a menu destination closes it and restores document scrolling', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><Navbar /></MemoryRouter>);
  await user.click(screen.getByRole('button', { name: 'Open menu' }));
  expect(document.body.style.overflow).toBe('hidden');
  await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Contact' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(document.body.style.overflow).not.toBe('hidden');
});
