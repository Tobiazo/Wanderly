// CityListItem.test.tsx
import { render, screen } from '@testing-library/react';
import { CityListItem } from '@/components/gridViewComponents/CityListItem';
import { describe, expect, test } from 'vitest';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';

describe('CityListItem', () => {
  const mockCity = {
    name: 'Oslo',
    latitude: 59.9139,
    longitude: 10.7522,
    description: 'A beautiful city in Norway.',
    innhabitants: 600000,
    country: { name: 'Norway', isocode: 'NO', continentId: 'EU' },
    continent: { name: 'Europe' },
    image:
      'https://nationalparks-15bc7.kxcdn.com/images/parks/beijing-great-wall/20210207172418-China%27s%20Great%20Wall%20national%20park%20area.jpg?width=1170&height=360',
  };
  test('renders city information correctly', () => {
    render(
      <BrowserRouter>
        <CityListItem city={mockCity} />
      </BrowserRouter>,
    );
    expect(screen.getByText(/Oslo, Norway/i)).toBeInTheDocument();
    expect(screen.getByText(/A beautiful city in Norway/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explore/i })).toBeInTheDocument();
  });

  // TODO: Test Explore button
});
