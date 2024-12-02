// App.test.tsx
import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../../src/pages/home/index.tsx';  // Adjust path as needed
import { Provider } from 'react-redux';
import { store } from '../../src/redux/store/index.ts';  
import React from 'react';

describe('App Component', () => {
  it('should match the snapshot', () => {
    const { asFragment } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );
    expect(asFragment()).toMatchSnapshot();  
  });
});
