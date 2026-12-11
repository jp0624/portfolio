import {fireEvent, render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {expect, it} from 'vitest';
import {TechnicalScene} from '../src/LabScene';
import {LabDemo} from '../src/LabDemos';

it('changes sculpture layers and keeps each project reachable', async () => {
  const user = userEvent.setup();
  render(<TechnicalScene/>);
  expect(screen.getByRole('link', {name: 'Explore ShowScenes'}).getAttribute('href')).toBe('/projects/showscenes');
  await user.click(screen.getByRole('button', {name: 'Stack layers'}));
  expect(screen.getByRole('button', {name: 'Separate layers'})).toBeTruthy();
  await user.click(screen.getByRole('button', {name: 'Systems'}));
  expect(screen.getByRole('link', {name: 'Explore Signal Room'}).getAttribute('href')).toBe('/projects/signal-room');
  expect(screen.getByRole('button', {name: 'Stack layers'})).toBeTruthy();
  await user.click(screen.getByRole('button', {name: 'Delivery'}));
  expect(screen.getByRole('link', {name: 'Explore Postmedia'}).getAttribute('href')).toBe('/#postmedia-experience');
});

it('recalculates fantasy points from the same stat line', async () => {
  const user = userEvent.setup();
  render(<LabDemo project="draft-buzzer"/>);
  expect(screen.getByRole('status').textContent).toBe('17.9 fantasy points');
  await user.click(screen.getByRole('button', {name: 'Standard'}));
  expect(screen.getByRole('status').textContent).toBe('14.4 fantasy points');
  await user.click(screen.getByRole('button', {name: 'Full PPR'}));
  expect(screen.getByRole('status').textContent).toBe('21.4 fantasy points');
});

it('shows the downstream impact and recovery of an inventory failure', async () => {
  const user = userEvent.setup();
  render(<LabDemo project="signal-room"/>);
  await user.click(screen.getByRole('button', {name: 'Inventory fails'}));
  expect(screen.getByText('Checkout paused')).toBeTruthy();
  expect(screen.getByText('Offline')).toBeTruthy();
  await user.click(screen.getByRole('button', {name: 'Verify recovery'}));
  expect(screen.getByText('Checkout restored')).toBeTruthy();
  expect(screen.queryByText('Offline')).toBeNull();
});

it('exposes a scan result as text as visitors scrub the intersection', () => {
  render(<LabDemo project="lidar-point-cloud-viewer"/>);
  const slider = screen.getByRole('slider', {name: 'Scan progress'});
  fireEvent.change(slider, {target: {value: '0'}});
  expect(screen.getByRole('status').textContent).toBe('0 synthetic returns');
  fireEvent.change(slider, {target: {value: '100'}});
  expect(screen.getByRole('status').textContent).toBe('48 synthetic returns');
});
