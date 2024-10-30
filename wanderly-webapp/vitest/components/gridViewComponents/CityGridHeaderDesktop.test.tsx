import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CityGridHeaderDesktop } from '@/components/gridViewComponents/CityGridHeaderDesktop';
import { describe, it, vi, expect } from 'vitest';
import '@testing-library/jest-dom';
import { MockPointerEvent } from 'vitest/setup';

function setup(tsx: React.ReactElement) {
  return {
    user: userEvent.setup(),
    ...render(tsx),
  };
}

// Mock ResizeObserver
class ResizeObserver {
  callback: ResizeObserverCallback;
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserver;

// Mock debounce to execute immediately
vi.mock('lodash.debounce', () => ({
  default: (fn: unknown) => fn,
}));

describe('CityGridHeaderDesktop', () => {
  const mockSetSortOrder = vi.fn();
  const mockSetToggleView = vi.fn();
  const mockSetContinentFilter = vi.fn();
  const mockSetPopulationRange = vi.fn();
  const mockSetSearchTerm = vi.fn();
  const mockApplyFilter = vi.fn();

  const defaultProps = {
    setSortOrder: mockSetSortOrder,
    setContinentFilter: mockSetContinentFilter,
    continentFilter: 'none',
    populationRange: [0, 50000000],
    setPopulationRange: mockSetPopulationRange,
    setToggleView: mockSetToggleView,
    toggleView: true,
    setSearchTerm: mockSetSearchTerm,
    applyFilter: mockApplyFilter,
  };

  it('renders and allows typing in the search input', () => {
    render(<CityGridHeaderDesktop {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('Search');
    fireEvent.change(searchInput, { target: { value: 'Oslo' } });

    expect(mockSetSearchTerm).toHaveBeenCalledWith('Oslo');
  });

  it('opens filter dialog and selects continent', async () => {
    const { user } = setup(<CityGridHeaderDesktop {...defaultProps} />);

    await user.click(screen.getByText(/Filters/i));
    fireEvent.pointerDown(
      screen.getByText(/Select Continent/i),
      new MockPointerEvent('pointerdown', {
        ctrlKey: false,
        button: 0,
      }),
    );
    await user.click(screen.getByText(/Asia/i));
    expect(mockSetContinentFilter).toHaveBeenCalledWith('Asia');
  });

  it('applies filters when clicking apply button', () => {
    render(<CityGridHeaderDesktop {...defaultProps} />);

    const filterButton = screen.getByText(/Filters/i);
    fireEvent.click(filterButton);

    const applyButton = screen.getByText(/Apply filters/i);
    fireEvent.click(applyButton);

    expect(mockApplyFilter).toHaveBeenCalled();
  });

  it('sorts cities in ascending order', async () => {
    const { user } = setup(<CityGridHeaderDesktop {...defaultProps} />);

    fireEvent.pointerDown(
      screen.getByText(/Sort By/i),
      new MockPointerEvent('pointerdown', {
        ctrlKey: false,
        button: 0,
      }),
    );
    await user.click(screen.getByText(/A to Z/i));
    expect(mockSetSortOrder).toHaveBeenCalledWith('asc');
  });

  it('sorts cities in descending order', async () => {
    const { user } = setup(<CityGridHeaderDesktop {...defaultProps} />);

    fireEvent.pointerDown(
      screen.getByText(/Sort By/i),
      new MockPointerEvent('pointerdown', {
        ctrlKey: false,
        button: 0,
      }),
    );
    await user.click(screen.getByText(/Z to A/i));
    expect(mockSetSortOrder).toHaveBeenCalledWith('desc');
  });

  it('toggles view when clicking Toggle View button', () => {
    render(<CityGridHeaderDesktop {...defaultProps} />);

    const toggleButton = screen.getByText(/Toggle View/i);
    fireEvent.click(toggleButton);

    expect(mockSetToggleView).toHaveBeenCalledWith(false);
  });
});
