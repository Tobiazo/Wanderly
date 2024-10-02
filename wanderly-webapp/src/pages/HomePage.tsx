import { CountryGrid } from '../components/CountryGrid/CountryGrid';

function App() {
  const countries = [
    'Norway',
    'Brazil',
    'Japan',
    'Canada',
    'Germany',
    'Australia',
    'South Africa',
    'India',
    'Argentina',
    'Spain',
    'Sweden',
    'Mexico',
    'China',
    'Italy',
    'Egypt',
    'France',
    'New Zealand',
    'Russia',
    'Colombia',
    'Thailand',
    'Netherlands',
    'Kenya',
    'Saudi Arabia',
    'Vietnam',
    'Greece',
  ];
  return (
    <>
      <CountryGrid countries={countries} />
    </>
  );
}

export default App;
