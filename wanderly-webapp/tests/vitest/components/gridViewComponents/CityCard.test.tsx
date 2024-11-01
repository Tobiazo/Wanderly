// CityListItem.test.tsx
import { render, screen } from '@testing-library/react';
import { CityCard } from '@/components/gridViewComponents/CityCard';
import { describe, expect, test } from 'vitest';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';

describe('CityCard', () => {
  const mockCity = {
    name: 'Stockholm',
    latitude: 59.9139,
    longitude: 10.7522,
    description: 'A beautiful city in Sweden.',
    innhabitants: 600000,
    country: { name: 'Sweden', isocode: 'SE', continentId: 'Europe' },

    continent: { name: 'Europe' },
    image:
      'https://nationalparks-15bc7.kxcdn.com/images/parks/beijing-great-wall/20210207172418-China%27s%20Great%20Wall%20national%20park%20area.jpg?width=1170&height=360',
  };
  test('renders city information correctly', () => {
    render(
      <BrowserRouter>
        <CityCard city={mockCity} />
      </BrowserRouter>,
    );
    expect(screen.getByText(/Stockholm/i)).toBeInTheDocument();
    expect(screen.getByText(/Sweden/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explore/i })).toBeInTheDocument();
  });

  // TODO: Test Explore button
});
