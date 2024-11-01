import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CityGridHeader } from '@/components/gridViewComponents/CityGridHeader';
import { Provider } from 'react-redux';
import { store } from '@/redux/store';

const mockProps = {
  setSortOrder: () => {},
  sortOrder: 'asc' as 'asc' | 'desc',
  setToggleView: () => {},
  setContinentFilter: () => {},
  continentFilter: 'Europe',
  populationRange: [100000, 1000000],
  setPopulationRange: () => {},
  toggleView: false,
  setSearchTerm: () => {},
  applyFilter: () => {},
};

describe('CityGridHeader', () => {
  it('renders the mobile header on small screens', () => {
    window.innerWidth = 400;
    window.dispatchEvent(new Event('resize'));

    render(
      <Provider store={store}>
        <CityGridHeader {...mockProps} />
      </Provider>,
    );
    const mobileHeader = screen.getByTestId('mobile-header');

    expect(mobileHeader).toBeInTheDocument();
  });

  it('renders the desktop header on large screens', () => {
    window.innerWidth = 1500;
    window.dispatchEvent(new Event('resize'));

    render(
      <Provider store={store}>
        <CityGridHeader {...mockProps} />
      </Provider>,
    );
    const desktopHeader = screen.getByTestId('desktop-header');
    expect(desktopHeader).toBeInTheDocument();
  });
});
