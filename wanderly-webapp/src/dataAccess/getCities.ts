import { City } from '@/types/city';

interface GetCitiesResponse {
  data: {
    cities: City[] | null;
  };
  errors?: {
    message: string;
  }[];
}

interface getCitiesProps {
  continent: string;
  minInhabitants: number;
  maxInhabitants: number;
  sortOrder: 'asc' | 'desc';
  searchTerm: string;
}
export async function getCities({
  continent = '',
  minInhabitants = 0,
  maxInhabitants = 9999999999,
  sortOrder = 'asc',
  searchTerm = '',
}: getCitiesProps) {
  const query = `
    query {
      cities(
        continentId: "${continent}", 
        minInhabitants: ${minInhabitants}, 
        maxInhabitants: ${maxInhabitants}, 
        orderBy: "${sortOrder}",
        searchTerm: "${searchTerm}"
        ){
          name
          latitude
          longitude
          inhabitants
          description
          image
          country {
            name
            }
          continent {
            name
            }
          }
        }
        `;

  const response = await fetch('http://localhost:4000/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as GetCitiesResponse;
}
