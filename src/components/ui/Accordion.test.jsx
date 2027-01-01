import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Accordion from './Accordion';
const items = [{ id: 'one', title: 'Frontend', content: <p>Interface details</p> }, { id: 'two', title: 'Backend', content: <p>API details</p> }];
test('keyboard activation expands the right panel and closes the previous one', async () => {
  const user = userEvent.setup();
  render(<Accordion items={items} idPrefix="expertise" />);
  const first = screen.getByRole('button', { name: 'Frontend' });
  first.focus(); await user.keyboard('{Enter}');
  expect(first).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('Interface details')).toBeVisible();
  const second = screen.getByRole('button', { name: 'Backend' });
  second.focus(); await user.keyboard(' ');
  expect(first).toHaveAttribute('aria-expanded', 'false');
  expect(second).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('API details')).toBeVisible();
});

test.each([[-52, 24, true], [120, 196, false]])('a switch at top %i corrects only a clipped heading', async (top, bottom, clipped) => {
  const user = userEvent.setup();
  render(<Accordion items={items} idPrefix="expertise" />);
  await user.click(screen.getByRole('button', { name: 'Frontend' }));
  HTMLElement.prototype.scrollIntoView.mockClear();
  const second = screen.getByRole('button', { name: 'Backend' });
  const bounds = jest.spyOn(second, 'getBoundingClientRect').mockReturnValue({ top, bottom });
  try {
    second.focus();
    await user.keyboard('{Enter}');
    expect(second).toHaveFocus();
    expect(screen.getAllByRole('region')).toHaveLength(1);
    expect(screen.getByText('API details')).toBeVisible();
    expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledTimes(clipped ? 1 : 0);
    if (clipped) expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant', block: 'nearest', inline: 'nearest' });
  } finally {
    bounds.mockRestore();
  }
});
