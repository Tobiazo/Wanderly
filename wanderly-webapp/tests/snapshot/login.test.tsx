import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoginPage from '../../src/pages/login/index.tsx';
import { Provider } from 'react-redux';
import { store } from '../../src/redux/store/index.ts';
import { BrowserRouter } from 'react-router-dom';
import React from 'react';

describe('LoginPage Component', () => {
  it('should match the snapshot', () => {
    const { asFragment } = render(
      <Provider store={store}>
        <BrowserRouter>
          <LoginPage />
        </BrowserRouter>
      </Provider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
