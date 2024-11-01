import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { CityGrid } from '@/components/gridViewComponents/CityGrid';
import { describe, it, expect, vi, Mock } from 'vitest';
import '@testing-library/jest-dom';
import { getCities } from '@/dataAccess/getCities';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@/redux/store';

// Mock the getCities function
vi.mock('@/dataAccess/getCities');

// Mock data for cities
const mockCities = [
  {
    name: 'Oslo',
    latitude: 59.9139,
    longitude: 10.7522,
    inhabitants: 600000,
    description: 'A beautiful city in Norway.',
    image: '/oslo.jpg',
    country: { name: 'Norway' },
    continent: { name: 'Europe' },
  },
  {
    name: 'Stockholm',
    latitude: 59.3293,
    longitude: 18.0686,
    inhabitants: 1000000,
    description: 'A beautiful city in Sweden.',
    image: '/stockholm.jpg',
    country: { name: 'Sweden' },
    continent: { name: 'Europe' },
  },
];

describe('CityGrid', () => {
  beforeEach(() => {
    (getCities as Mock).mockResolvedValue(mockCities);
  });

  const renderCityGrid = () =>
    render(
      <Provider store={store}>
        <BrowserRouter>
          <CityGrid />
        </BrowserRouter>
      </Provider>
    );

  it('renders the grid layout and displays city cards', async () => {
    renderCityGrid();

    // Wait for city cards to render
    await waitFor(() => {
      mockCities.forEach((city) => {
        expect(screen.getByText(city.name)).toBeInTheDocument();
        expect(screen.getByText(city.country.name)).toBeInTheDocument();
      });
    });
  });

  it('toggles to list view and displays city details', async () => {
    renderCityGrid();

    await waitFor(() => {
      expect(screen.getByText(/Oslo/i)).toBeInTheDocument();
    });

    // Toggle to list view
    const toggleButton = screen.getByText(/Toggle View/i);
    fireEvent.click(toggleButton);

    // Check if city details appear in list view
    mockCities.forEach((city) => {
      expect(screen.getByText(new RegExp(`${city.name}, ${city.country.name}`, 'i'))).toBeInTheDocument();
      expect(screen.getByText(city.description)).toBeInTheDocument();
    });
  });

  it('displays a message if no cities match the search criteria', async () => {
    (getCities as Mock).mockResolvedValue([]);
    renderCityGrid();

    await waitFor(() => {
      expect(screen.getByText('No cities found for the search')).toBeInTheDocument();
    });
  });
});

