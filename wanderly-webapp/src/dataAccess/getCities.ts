import { SERVER_URL } from '@/lib/constant';
import { City, MinimalCity } from '@/types/city';

interface GetCitiesResponse {
  data: {
    cities: City[] | null;
  };
  errors?: {
    message: string;
  }[];
}

interface GetCityResponse {
  data: {
    city: City | null;
  };
  errors?: {
    message: string;
  }[];
}

interface GetAllCitiesResponse {
  data: {
    cities: MinimalCity[] | null;
  };
  errors?: {
    message: string;
  }[];
}

export async function getCities(
  currentPage: number | null = null,
  pageSize: number | null = null,
  continent: string = '',
  sortOrder: 'asc' | 'desc' | 'population-desc' | 'population-asc' = 'asc',
  searchTerm = '',
) {
  const skip = currentPage && pageSize && (currentPage - 1) * pageSize;
  const query = `
    query {
      cities
      (
        ${
          currentPage && pageSize
            ? `
        skip: ${skip},
        take: ${pageSize},
    `
            : ''
        }
        continentId: "${continent}",
        orderBy: "${sortOrder}",
        searchTerm: "${searchTerm || ''}"
        )
        {
          name
          latitude
          longitude
          inhabitants
          description
          image
          country {
            name
            isocode
            continentId
            }
          }
        }
        `;

  const response = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as GetCitiesResponse;
}

export async function getCity(name: string): Promise<GetCityResponse> {
  const query = `
    query {
      city(name: "${name}") {
        name
        latitude
        longitude
        inhabitants
        description
        image
        country {
          name
          isocode
          continentId
        }
      }
    }`;

  const response = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error(`Network response was not ok: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();

  if (result.errors) {
    throw new Error(`GraphQL error!`);
  }

  return result as GetCityResponse;
}

export async function getAllCities() {
  const query = `
    query {
      cities(take:10000000)
        {
          name
          latitude
          longitude
          inhabitants
          description
          image
          country {
            name
            isocode
            continentId
            }
          }
        }
        `;

  const response = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as GetAllCitiesResponse;
}
