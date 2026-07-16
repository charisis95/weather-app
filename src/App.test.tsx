import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { App } from './App';

const mockFetch = vi.fn();
globalThis.fetch = mockFetch;

test('renders the weather application shell', () => {
  mockFetch.mockImplementation(() => new Promise(() => undefined));
  render(<App />);

  expect(screen.getByText('Skyline')).toBeInTheDocument();
  expect(screen.getByRole('searchbox', { name: /search by city/i })).toBeInTheDocument();
  expect(screen.getByText(/checking the skies/i)).toBeInTheDocument();
});
