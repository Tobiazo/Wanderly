import { SERVER_URL } from '@/lib/constant';
import { User } from '@/types/user';

interface UpdateResponse {
  data: {
    user: User;
  };
  errors?: {
    message: string;
  }[];
}

export const updateWantToVisitCity = async (cityName: string) => {
  const query = `
    mutation {
      user: updateWantToVisitCity(wantToVisitCityName: "${cityName}") {
        id
        username
        wantToVisitCity {
        latitude
        longitude
        name
        image
        country {
        name
        isocode
        continentId
        }
        }
        visitedCity{
        latitude
        longitude
        name
        image
        country{
        name
        isocode
        continentId
        }
        }      
      }
    }
  `;

  const response = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as UpdateResponse;
};
