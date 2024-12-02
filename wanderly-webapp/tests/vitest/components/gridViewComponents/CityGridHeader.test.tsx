import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { CityGridHeader } from '@/components/gridViewComponents/cityGridHeader';
import { Provider } from 'react-redux';
import { store } from '@/redux/store';

describe('CityGridHeader', () => {
  const mockSetSearchTerm = vi.fn();
  const mockApplyFilter = vi.fn();
  const mockSetToggleView = vi.fn();
  vi.mock('use-debounce', () => {
    return {
      useDebouncedCallback: (fn: (...args: never[]) => void) => fn,
    };
  });

  const mockProps = {
    setSortOrder: () => {},
    sortOrder: 'asc' as 'asc' | 'desc',
    setToggleView: mockSetToggleView,
    setContinentFilter: () => {},
    continentFilter: 'Europe',
    toggleView: false,
    setSearchTerm: mockSetSearchTerm,
    applyFilter: mockApplyFilter,
    searchTerm: '',
  };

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

  it('renders and allows typing in the search input', () => {
    render(
      <Provider store={store}>
        <CityGridHeader {...mockProps} />
      </Provider>,
    );

    const searchInput = screen.getByPlaceholderText('Search');
    fireEvent.change(searchInput, { target: { value: 'Oslo' } });

    expect(mockSetSearchTerm).toHaveBeenCalledWith('Oslo');
    expect(mockApplyFilter).toHaveBeenCalled();
  });

  it('toggles view when clicking Toggle View button', () => {
    render(
      <Provider store={store}>
        <CityGridHeader {...mockProps} />
      </Provider>,
    );
    const toggleButton = screen.getByTestId('tw-button');
    fireEvent.click(toggleButton);

    expect(mockSetToggleView).toHaveBeenCalled();
  });
});
