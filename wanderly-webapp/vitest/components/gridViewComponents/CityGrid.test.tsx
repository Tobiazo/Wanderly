import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { CityGrid } from '@/components/gridViewComponents/CityGrid';
import { describe, it, expect, vi, Mock } from 'vitest';
import '@testing-library/jest-dom';
import { getCities } from '@/dataAccess/getCities';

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
  it('renders the grid layout and city cards', async () => {
    (getCities as Mock).mockResolvedValue(mockCities);
    render(<CityGrid />);
    await waitFor(() => {
      mockCities.forEach((city) => {
        expect(screen.getByText(new RegExp(city.name, 'i'))).toBeInTheDocument();
        expect(screen.getByText(new RegExp(city.country.name, 'i'))).toBeInTheDocument();
      });
    });
  });

  it('renders the city list components when toggleView is false', async () => {
    (getCities as Mock).mockResolvedValue(mockCities);
    render(<CityGrid />);
    await waitFor(() => {
      expect(screen.getByText(/oslo/i)).toBeInTheDocument();
    });
    const toggleButton = screen.getByText(/Toggle View/i);
    fireEvent.click(toggleButton);
    mockCities.forEach((city) => {
      expect(screen.getByText(new RegExp(city.name + ', ' + city.country.name, 'i'))).toBeInTheDocument();
      expect(screen.getByText(new RegExp(city.description, 'i'))).toBeInTheDocument();
    });
  });
  //   it('sorts cities alphabetically in ascending order', async () => {
  //     (getCities as vi.Mock).mockResolvedValue(mockCities);
  //     render(<CityGrid />);
  //     await waitFor(() => {
  //         expect(screen.getByText(/Oslo/i)).toBeInTheDocument();
  //       });
  //     fireEvent.pointerDown(
  //         screen.getByText(/Sort By/i),
  //         new PointerEvent('pointerdown', {
  //           ctrlKey: false,
  //           button: 0,
  //         })
  //       );

  //       const selectedOption = await waitFor(() => screen.findByText("A to Z"));
  //       fireEvent.click(selectedOption);

  //       const city1 = screen.getByText(/Oslo/i);
  //       const city2 = screen.getByText(/Stockholm/i);

  //       expect(city1.compareDocumentPosition(city2)).toBe(2);
  //     });
});
