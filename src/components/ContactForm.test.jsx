import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ContactForm from './ContactForm';
async function fillDraft(user) {
  await user.type(screen.getByRole('textbox', { name: /Your name/ }), 'Jane');
  await user.type(screen.getByRole('textbox', { name: /Email address/ }), 'jane@example.com');
  await user.type(screen.getByRole('textbox', { name: /Message/ }), 'I would like to discuss a product.');
}
afterEach(() => { delete global.fetch; });
test.each(['netlify', 'mailto'])('a malformed email preserves the draft without starting %s delivery', async mode => {
  global.fetch = jest.fn();
  const user = userEvent.setup(); render(<ContactForm mode={mode} />); await fillDraft(user);
  const email = screen.getByRole('textbox', { name: /Email address/ });
  await user.clear(email); await user.type(email, 'me@example..com');
  await user.click(screen.getByRole('button', { name: mode === 'netlify' ? 'Send message' : 'Prepare email draft' }));
  expect(screen.getByText('Please enter a valid email address.')).toBeVisible();
  expect(email).toHaveValue('me@example..com');
  expect(screen.getByRole('textbox', { name: /Message/ })).toHaveValue('I would like to discuss a product.');
  expect(global.fetch).not.toHaveBeenCalled();
  expect(screen.queryByRole('link', { name: 'Open prepared email' })).not.toBeInTheDocument();
});
test('invalid input stays in the form and exposes field errors without sending', async () => {
  const user = userEvent.setup(); render(<ContactForm mode="netlify" />);
  await user.click(screen.getByRole('button', { name: 'Send message' }));
  expect(screen.getByText('Please enter your name.')).toBeVisible();
  expect(screen.getByText('Please enter a valid email address.')).toBeVisible();
  expect(screen.queryByText(/Message sent/i)).not.toBeInTheDocument();
});
test('pending prevents duplicate submission and success only follows the server response', async () => {
  let complete;
  global.fetch = () => new Promise(resolve => { complete = resolve; });
  const user = userEvent.setup(); render(<ContactForm mode="netlify" />); await fillDraft(user);
  await user.click(screen.getByRole('button', { name: 'Send message' }));
  expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();
  expect(screen.queryByText(/Message sent/i)).not.toBeInTheDocument();
  complete({ ok: true });
  await waitFor(() => expect(screen.getByText(/Message sent/i)).toBeVisible());
});
test.each(['network', 'server'])('a %s failure preserves the draft and exposes an honest error', async failure => {
  global.fetch = async () => { if (failure === 'network') throw new Error('Offline'); return { ok: false }; };
  const user = userEvent.setup(); render(<ContactForm mode="netlify" />); await fillDraft(user);
  await user.click(screen.getByRole('button', { name: 'Send message' }));
  expect(await screen.findByRole('alert')).toHaveTextContent(/couldn.t send/i);
  expect(screen.getByRole('textbox', { name: /Message/ })).toHaveValue('I would like to discuss a product.');
  expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled();
});
test('local mode prepares an email draft and never claims server delivery', async () => {
  const user = userEvent.setup(); render(<ContactForm mode="mailto" />); await fillDraft(user);
  await user.click(screen.getByRole('button', { name: 'Prepare email draft' }));
  expect(screen.getByRole('link', { name: 'Open prepared email' })).toHaveAttribute('href', expect.stringContaining('mailto:kgobi24lk@gmail.com?'));
  expect(screen.queryByText(/Message sent/i)).not.toBeInTheDocument();
});
