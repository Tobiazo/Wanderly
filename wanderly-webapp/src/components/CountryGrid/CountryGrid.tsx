import { useState } from 'react';
import { CountryCard } from '../CountryCard/CountryCard';
import { CountryListItem } from '../CountryListItem/CountryListItem';
import { CountryGridHeader } from '../CountryGridHeader/CountryGridHeader';

const CountryGrid = ({ countries }: { countries: Array<string> }) => {
  const [toggleView, setToggleView] = useState(true);
  const [sortedCountries, setSortedCountries] = useState(countries);

  const handleSort = (value: string) => {
    //TODO: Replace with backend API call
    if (value === 'asc') {
      setSortedCountries([...countries].sort());
    } else {
      setSortedCountries([...countries].sort().reverse());
    }
  };

  return (
    <div>
      {/* Sort and Filter */}
      <CountryGridHeader handleSort={handleSort} toggleView={toggleView} setToggleView={setToggleView} />

      {/* Grid */}
      {toggleView ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {sortedCountries.map((element) => (
            <CountryCard countryName={element} />
          ))}
        </div>
      ) : (
        <div>
          {sortedCountries.map((element) => (
            <CountryListItem countryName={element} />
          ))}
        </div>
      )}
    </div>
  );
};

export { CountryGrid };
