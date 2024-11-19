import { SERVER_URL } from '@/lib/constant';
import { UserResponse } from '@/types/user';

export const verifyUser = async () => {
  const query = `
    query {
      user{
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

  return (await response.json()) as UserResponse;
};

export const updateVisitedCity = async (cityName: string) => {
  const query = `
    mutation ($cityName: String!) {
      user: updateVisitedCity(visitedCityName: $cityName) {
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
    body: JSON.stringify({ query, variables: { cityName } }),
  });

  return (await response.json()) as UserResponse;
};

export const updateWantToVisitCity = async (cityName: string) => {
  const query = `
    mutation ($cityName: String!) {
      user: updateWantToVisitCity(wantToVisitCityName: $cityName) {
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
    body: JSON.stringify({ query, variables: { cityName } }),
  });

  return (await response.json()) as UserResponse;
};
