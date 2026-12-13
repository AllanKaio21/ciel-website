import React from 'react';
import { render, screen, within } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
});

test('renders Ciel landing page with navigation and primary CTA', () => {
  render(<App />);

  const nav = screen.getByRole('navigation', { name: /Navegação principal/i });
  expect(nav).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Início/i })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Recursos/i })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Comandos/i })).toBeInTheDocument();
  expect(within(nav).getByRole('link', { name: /Sobre/i })).toBeInTheDocument();
  expect(screen.getAllByText(/Adicionar ao Discord/i).length).toBeGreaterThan(0);
});
