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
          name
          latitude
          longitude
        }
        visitedCity {
          name
          country{
          name
          isocode
          continentId
        }
          latitude
          longitude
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
