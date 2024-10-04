import { CountryCard } from '../CountryCard/CountryCard';
import { CountryListItem } from '../CountryListItem/CountryListItem';
import { CountryGridHeader } from '../CountryGridHeader/CountryGridHeader';
import { City } from '@/types/city';
import { useState, useEffect } from 'react';


const CountryGrid = () => {
  const [toggleView, setToggleView] = useState(true);
  const [cities, setCities] = useState<City[]>([]); // Store cities data
  const [populationRange, setPopulationRange] = useState([0, 50000000]); // Store population range
  const [continentFilter, setContinentFilter] = useState("none"); // Store continent filter
  const [query, setQuery] = useState(`{
          cities{
            name
            latitude
            longitude
            inhabitants
            description
            country{name}
            continent{name}}
        }`);

  // Async function to fetch cities data
  async function getCities(query: string): Promise<City[]> {
    const results = await fetch('http://localhost:4000/graphql', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        query: query
      })
    });
  
    const response = await results.json();
    console.log("Full GraphQL Response:", response);
  
    if (response.errors) {
      console.error("GraphQL Error:", response.errors);  // Log GraphQL errors
      throw new Error("GraphQL query failed");
    }
  
    if (!response.data || !response.data.cities) {
      throw new Error("Invalid response format");
    }
  
    return response.data.cities;
  }
  

  // Fetch cities on component mount
  useEffect(() => {
    getCities(query).then(fetchedCities => {
      setCities(fetchedCities); // Set the cities state with the fetched data
    });
  }, [query]); // Empty dependency array to run only on mount


  
  
  
  const handleSort = (value: string) => {
    //TODO: Replace with backend API call
    if (value === 'asc') {
        // Sort cities alphabetically in ascending order
    } else if (value === 'desc') {
        // Sort cities alphabetically in descending order
        }
  };

  const applyFilter = () => {
    if(continentFilter === "none") {
        const query = `{cities (minInhabitants: ${populationRange[0]}, maxInhabitants: ${populationRange[1]}){
            name
            latitude
            longitude
            inhabitants
            description
            country{name}
            continent{name}}
        }`
      setQuery(query);
    } else{
        const query = `{cities(continentId: "${continentFilter}", minInhabitants: ${populationRange[0]}, maxInhabitants: ${populationRange[1]}){
            name
            latitude
            longitude
            inhabitants
            description
            country{name}
            continent{name}}
        }`
        setQuery(query);
    }
      

  }

    // // Changes data shown based on population range and continent filter
    // useEffect(() => {
    // if(continentFilter === "none") {
    //     const query = `{cities (minInhabitants: ${populationRange[0]}, maxInhabitants: ${populationRange[1]}){
    //         name
    //         latitude
    //         longitude
    //         inhabitants
    //         description
    //         country{name}
    //         continent{name}}
    //     }`
    //   setQuery(query);
    // } else{
    //     const query = `{cities(continentId: "${continentFilter}", minInhabitants: ${populationRange[0]}, maxInhabitants: ${populationRange[1]}){
    //         name
    //         latitude
    //         longitude
    //         inhabitants
    //         description
    //         country{name}
    //         continent{name}}
    //     }`
    //     setQuery(query);
    // }
    //   }, [populationRange, continentFilter]); // Empty dependency array to run only on mount

  return (
    <div>
      {/* Sort and Filter */}
      <CountryGridHeader handleSort={handleSort} setContinentFilter={setContinentFilter} continentFilter={continentFilter} populationRange={populationRange} setPopulationRange={setPopulationRange} toggleView={toggleView} setToggleView={setToggleView} applyFilter={applyFilter}/>

      {/* Grid */}
      {toggleView ? (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {cities.map((element) => (
            <CountryCard cityName={element.name} countryName={element.country.name} />
          ))}
        </div>
      ) : (
        <div>
          {cities.map((element) => (
            <CountryListItem city={element} />
          ))}
        </div>
      )}
    </div>
  );
};

export { CountryGrid };
