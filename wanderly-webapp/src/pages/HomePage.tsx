import { Button } from '../components/ui/button';
import { CountryCard } from '../components/CountryCard/CountryCard';

function App() {
  return (
    <>
      <h1 className="text-3xl">Hello world!</h1>
      <Button>Click me!</Button>
      <div className='flex flex-row'>
        <CountryCard countryName="United States of America"/>
        <CountryCard countryName="United Kingdom"/>
        <CountryCard countryName="Norway"/>
        <CountryCard countryName="Brazil"/>
      </div>
      
    </>
  );
}

export default App;
