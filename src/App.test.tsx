import React from 'react';
import { render, screen, within } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;

beforeAll(() => {
  window.scrollTo = jest.fn();
  Object.defineProperty(HTMLMediaElement.prototype, 'play', {
    configurable: true,
    value: jest.fn(() => Promise.resolve()),
  });
  Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
    configurable: true,
    value: jest.fn(),
  });
});

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      headers: {
        get: () => 'application/json',
      },
      json: () =>
        Promise.resolve({
          live: false,
          status: 'idle',
          track: null,
          lastTrack: null,
          recentTracks: [],
          lastInteraction: null,
          webhookConnected: false,
        }),
    } as unknown as Response)
  );
});

afterEach(() => {
  global.fetch = originalFetch;
});

test('renders Ciel landing page with navigation and primary CTA', async () => {
  render(<App />);

  const nav = screen.getByRole('navigation', { name: /Navegação principal/i });
  expect(nav).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Início/i })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Recursos/i })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Comandos/i })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Sobre/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Adicionar ao Discord/i).length).toBeGreaterThan(0);

  expect(
    await screen.findByText(/Pronto para receber músicas do Discord/i)
  ).toBeInTheDocument();
});
