import { render, screen, fireEvent, waitFor } from '@testing-library/react';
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
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserver;

// Mock debounce to execute immediately
vi.mock('use-debounce', () => ({
  useDebouncedCallback: (fn: unknown) => fn,
}));

describe('CityGridHeaderDesktop', () => {
  const mockSetSortOrder = vi.fn();
  const mockSetToggleView = vi.fn();
  const mockSetContinentFilter = vi.fn();
  const mockSetPopulationRange = vi.fn();
  const mockSetSearchTerm = vi.fn();
  const mockApplyFilter = vi.fn();

  const continents = [{ name: 'Asia' }, { name: 'Europe' }];
  const defaultProps = {
    setSortOrder: mockSetSortOrder,
    sortOrder: 'asc' as 'asc' | 'desc',
    setContinentFilter: mockSetContinentFilter,
    continentFilter: 'none',
    populationRange: [0, 50000000],
    setPopulationRange: mockSetPopulationRange,
    setToggleView: mockSetToggleView,
    toggleView: true,
    setSearchTerm: mockSetSearchTerm,
    applyFilter: mockApplyFilter,
    continents: continents,
  };

  document.head.insertAdjacentHTML(
    'beforeend',
    `<style>
      [data-testid="shadcn-select"] * {
        pointer-events: auto !important;
      }
    </style>`
  );

  it('renders and allows typing in the search input', () => {
    render(<CityGridHeaderDesktop {...defaultProps} />);

    const searchInput = screen.getByPlaceholderText('Search');
    fireEvent.change(searchInput, { target: { value: 'Oslo' } });

    expect(mockSetSearchTerm).toHaveBeenCalledWith('Oslo');
    expect(mockApplyFilter).toHaveBeenCalled();
  });

  it('opens filter dialog and selects continent', async () => {
    const { user } = setup(<CityGridHeaderDesktop {...defaultProps} />);
  
    await user.click(screen.getByText(/Filters/i)); // Opens the dialog
    screen.getByText(/Select Continent/i);
  
    await user.keyboard('{Enter}');
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Enter}');
  
    expect(mockSetContinentFilter).toHaveBeenCalledWith('Asia');
  });

  it('applies filters when clicking apply button', () => {
    render(<CityGridHeaderDesktop {...defaultProps} />);

    const filtersButton = screen.getByText('Filters', { exact: true });
    fireEvent.click(filtersButton);

    fireEvent.click(screen.getByText(/Apply filters/i));

    expect(mockApplyFilter).toHaveBeenCalled();
  });

  it('sorts cities in descending order', async () => {
    const { user } = setup(<CityGridHeaderDesktop {...defaultProps} />);
  
    await user.click(screen.getByText(/Sort By/i));
    await user.click(await waitFor(() => screen.getByText(/Z to A/i)));
  
    expect(mockSetSortOrder).toHaveBeenCalledWith('desc');
  });
  


  it('toggles view when clicking Toggle View button', () => {
    render(<CityGridHeaderDesktop {...defaultProps} />);

    const toggleButton = screen.getByText(/Toggle View/i);
    fireEvent.click(toggleButton);

    expect(mockSetToggleView).toHaveBeenCalledWith(false);
  });
});
