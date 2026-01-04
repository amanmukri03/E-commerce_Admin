import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import store from '../src/store/index.js';
import ProductForm from '../src/pages/ProductForm.jsx';

test('renders ProductForm and validates required fields', () => {
  render(
    <Provider store={store}>
      <MemoryRouter>
        <ProductForm />
      </MemoryRouter>
    </Provider>
  );
  fireEvent.click(screen.getByText('Save'));
  const errors = screen.queryAllByText(/Required|String must contain at least/i);
  expect(errors.length).toBeGreaterThan(0);
});
