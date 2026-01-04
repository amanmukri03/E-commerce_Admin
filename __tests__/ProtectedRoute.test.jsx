import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import store from '../src/store/index.js';
import ProtectedRoute from '../src/components/ProtectedRoute.jsx';

function renderWith(storeOverride) {
  return ({ children, initialEntries = ['/secret'] }) =>
    render(
      <Provider store={storeOverride || store}>
        <MemoryRouter initialEntries={initialEntries}>
          <Routes>
            <Route element={<ProtectedRoute />}> <Route path="/secret" element={<div>Secret</div>} /> </Route>
            <Route path="/login" element={<div>Login</div>} />
          </Routes>
        </MemoryRouter>
      </Provider>
    );
}

test('redirects unauthenticated users to /login', () => {
  renderWith()({});
  expect(screen.getByText('Login')).toBeInTheDocument();
});
