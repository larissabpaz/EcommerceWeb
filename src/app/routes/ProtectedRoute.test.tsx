import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { AuthContext } from '../providers/AuthContext';

describe('ProtectedRoute', () => {
  it('deve redirecionar usuário Customer para a vitrine ao tentar acessar rota Admin', () => {
    render(
      <AuthContext.Provider
        value={{
          user: { id: '1', email: 'c@test.com', fullName: 'Cliente', role: 'Customer' },
          isAuthenticated: true,
          isAdmin: false,
          login: async () => ({} as never),
          register: async () => ({} as never),
          logout: () => {},
        }}
      >
        <MemoryRouter initialEntries={['/admin']}>
          <Routes>
            <Route path="/" element={<div>Página Vitrine</div>} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute adminOnly>
                  <div>Painel Admin</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>
    );

    expect(screen.getByText('Página Vitrine')).toBeTruthy();
    expect(screen.queryByText('Painel Admin')).toBeNull();
  });
});
