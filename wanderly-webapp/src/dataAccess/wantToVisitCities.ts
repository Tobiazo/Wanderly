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
        }
        visitedCity {
          name
          country{
          name
          isocode
        }
        }
      }
    }
  `;

  const response = await fetch('http://localhost:4000/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as UpdateResponse;
};
