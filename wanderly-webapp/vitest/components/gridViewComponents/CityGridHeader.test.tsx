import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi, Mock } from 'vitest';
import { CityGridHeader } from '@/components/gridViewComponents/CityGridHeader';
import windowResizeThreshold from '@/lib/windowResizeThreshold';

vi.mock('@/lib/windowResizeThreshold', () => ({
  default: vi.fn(),
}));

vi.mock('@/components/gridViewComponents/CityGridHeaderMobile', () => ({
  CityGridHeaderMobile: () => <div data-testid="mobile-header">Mobile Header</div>,
}));
vi.mock('@/components/gridViewComponents/CityGridHeaderDesktop', () => ({
  CityGridHeaderDesktop: () => <div data-testid="desktop-header">Desktop Header</div>,
}));

describe('CityGridHeader', () => {
  const mockProps = {
    handleSort: vi.fn(),
    setToggleView: vi.fn(),
    setContinentFilter: vi.fn(),
    continentFilter: 'Europe',
    populationRange: [100000, 1000000],
    setPopulationRange: vi.fn(),
    toggleView: false,
    applyFilter: vi.fn(),
    sortOrder: 'asc',
    setSortOrder: vi.fn(),
    setSearchTerm: vi.fn(),
  };

  it('renders the mobile header when window size is small', () => {
    (windowResizeThreshold as Mock).mockReturnValue(true);
    render(<CityGridHeader {...mockProps} />);
    expect(screen.getByTestId('mobile-header')).toBeInTheDocument();
    expect(screen.queryByTestId('desktop-header')).not.toBeInTheDocument();
  });

  it('renders the desktop header when window size is large', () => {
    (windowResizeThreshold as Mock).mockReturnValue(false);
    render(<CityGridHeader {...mockProps} />);
    expect(screen.getByTestId('desktop-header')).toBeInTheDocument();
    expect(screen.queryByTestId('mobile-header')).not.toBeInTheDocument();
  });
});
