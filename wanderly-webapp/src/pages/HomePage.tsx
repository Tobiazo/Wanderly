import { Button } from '../components/ui/button';
import { CountryGrid } from '../components/CountryGrid/CountryGrid';

function App() {
  const countries = [
    "Norway", "Brazil", "Japan", "Canada", "Germany",
    "Australia", "South Africa", "India", "Argentina", "Spain",
    "Sweden", "Mexico", "China", "Italy", "Egypt",
    "France", "New Zealand", "Russia", "Colombia", "Thailand",
    "Netherlands", "Kenya", "Saudi Arabia", "Vietnam", "Greece"
  ];
  return (
    <>
      <h1 className="text-3xl">Hello world!</h1>
      <Button>Click me!</Button>
      <CountryGrid  countries={countries}/>
    </>
  );
}

export default App;
