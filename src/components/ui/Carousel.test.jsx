import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Carousel from './Carousel';
const renderItem = item => <a href={`#${item}`}>{item}</a>;
test('repeated keyboard navigation preserves focus when the slide link is replaced', async () => {
  const user = userEvent.setup();
  render(<Carousel items={['First', 'Second', 'Third']} renderItem={renderItem} label="Projects" />);
  screen.getByRole('link', { name: 'First' }).focus();
  await user.keyboard('{ArrowRight}{ArrowRight}');
  expect(screen.getByRole('link', { name: 'Third' })).toBeVisible();
  expect(screen.getByRole('region', { name: 'Projects' })).toHaveFocus();
});
test('navigation wraps, dots select, and arrow keys and touch move the active item', async () => {
  const user = userEvent.setup();
  render(<Carousel items={['First', 'Second', 'Third']} renderItem={renderItem} label="Featured projects" />);
  await user.click(screen.getByRole('button', { name: 'Previous slide' }));
  expect(screen.getByRole('link', { name: 'Third' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Next slide' }));
  expect(screen.getByRole('link', { name: 'First' })).toBeVisible();
  await user.click(screen.getByRole('button', { name: 'Go to slide 2' }));
  expect(screen.getByRole('link', { name: 'Second' })).toBeVisible();
  await user.keyboard('{ArrowRight}');
  expect(screen.getByRole('link', { name: 'Third' })).toBeVisible();
  const region = screen.getByRole('region', { name: 'Featured projects' });
  fireEvent.touchStart(region, { touches: [{ clientX: 250 }] });
  fireEvent.touchEnd(region, { changedTouches: [{ clientX: 30 }] });
  expect(screen.getByRole('link', { name: 'First' })).toBeVisible();
});
test('changing the list cannot leave an invalid selection and zero or one item needs no controls', async () => {
  const user = userEvent.setup();
  const { rerender } = render(<Carousel items={['First', 'Second']} renderItem={renderItem} label="Projects" />);
  await user.click(screen.getByRole('button', { name: 'Next slide' }));
  rerender(<Carousel items={['Only']} renderItem={renderItem} label="Projects" />);
  expect(screen.getByRole('link', { name: 'Only' })).toBeVisible();
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
  rerender(<Carousel items={[]} renderItem={renderItem} label="Projects" />);
  expect(screen.queryByRole('region')).not.toBeInTheDocument();
});
