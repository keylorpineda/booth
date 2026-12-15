import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { type ReactElement } from 'react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';

import { createQueryClient } from '../lib/query-client';
import { LoginPage } from './login-page';
import { RegisterPage } from './register-page';

function renderPage(page: ReactElement, path: string) {
  render(
    <QueryClientProvider client={createQueryClient()}>
      <MemoryRouter initialEntries={[path]}>{page}</MemoryRouter>
    </QueryClientProvider>,
  );
}

/** The links between sign in and sign up must keep their text (an empty link cannot be tapped). */
describe('sign in / sign up switch links', () => {
  it('sign in links to sign up with its text, keeping the redirect', () => {
    renderPage(<LoginPage />, '/login?redirect=%2Fdashboard');
    expect(screen.getByRole('link', { name: 'Crea una' })).toHaveAttribute(
      'href',
      '/register?redirect=%2Fdashboard',
    );
  });

  it('sign up links to sign in with its text', () => {
    renderPage(<RegisterPage />, '/register');
    expect(screen.getByRole('link', { name: 'Inicia sesión' })).toHaveAttribute('href', '/login');
  });
});
