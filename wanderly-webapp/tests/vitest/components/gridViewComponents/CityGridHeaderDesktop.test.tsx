import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CityGridHeaderDesktop } from '@/components/gridViewComponents/cityGridHeaderDesktop';
import { describe, it, vi, expect } from 'vitest';
import '@testing-library/jest-dom';
import { store } from '@/redux/store';
import { Provider } from 'react-redux';

function setup(tsx: React.ReactElement) {
  return {
    user: userEvent.setup(),
    ...render(tsx),
  };
}

// Mock ResizeObserver
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserver;

// Mock debounce
vi.mock('use-debounce', () => ({
  useDebouncedCallback: (fn: unknown) => fn,
}));

describe('CityGridHeaderDesktop', () => {
  const mockSetSortOrder = vi.fn();
  const mockSetContinentFilter = vi.fn();
  const mockSetSearchTerm = vi.fn();
  const mockApplyFilter = vi.fn();

  const continents = [{ name: 'Asia' }, { name: 'Europe' }];
  const defaultProps = {
    setSortOrder: mockSetSortOrder,
    sortOrder: 'asc' as 'asc' | 'desc',
    setContinentFilter: mockSetContinentFilter,
    continentFilter: 'none',
    toggleView: true,
    setSearchTerm: mockSetSearchTerm,
    applyFilter: mockApplyFilter,
    continents: continents,
  };

  it('apply continent filter', async () => {
    const { user } = setup(
      <Provider store={store}>
        <CityGridHeaderDesktop {...defaultProps} />
      </Provider>,
    );

    const continentDropdown = screen.getByText(/Select Continent/i);
    continentDropdown.style.pointerEvents = 'auto';

    await user.click(continentDropdown);
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Enter}');

    expect(mockSetContinentFilter).toHaveBeenCalledWith('Asia');
    expect(mockApplyFilter).toHaveBeenCalled();
  });

  it('sorts cities in descending order', async () => {
    const { user } = setup(
      <Provider store={store}>
        <CityGridHeaderDesktop {...defaultProps} />
      </Provider>,
    );

    const sortDropdown = screen.getByText(/Sort By/i);
    sortDropdown.style.pointerEvents = 'auto';

    await user.click(sortDropdown);
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Enter}');

    expect(mockSetSortOrder).toHaveBeenCalledWith('desc');
  });
});
