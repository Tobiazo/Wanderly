import { User } from '@/types/user';

interface UpdateResponse {
  data: {
    user: User;
  };
  errors?: {
    message: string;
  }[];
}

export const updateVisitedCity = async (cityName: string) => {
  const query = `
    mutation {
      user: updateVisitedCity(visitedCityName: "${cityName}") {
        id
        username
        wantToVisitCity {
          latitude
          longitude
          name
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

  const response = await fetch('http://localhost:3001/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as UpdateResponse;
};
