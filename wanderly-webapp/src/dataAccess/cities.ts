import { SERVER_URL } from '@/lib/constant';
import { GetAllCitiesResponse, GetCitiesResponse, GetCityResponse } from '@/types/city';

export async function getCities(
  currentPage: number | null = null,
  pageSize: number | null = null,
  continentId: string = '',
  sortOrder: 'asc' | 'desc' | 'population-desc' | 'population-asc' = 'asc',
  searchTerm = '',
) {
  const skip = currentPage && pageSize && (currentPage - 1) * pageSize;
  const query = `
    query ($sortOrder: String!, $searchTerm: String!, $continentId: String!) {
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
        continentId: $continentId,
        orderBy: $sortOrder,
        searchTerm: $searchTerm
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
    body: JSON.stringify({ query, variables: { continentId, sortOrder, searchTerm } }),
  });

  return (await response.json()) as GetCitiesResponse;
}

export async function getCity(name: string): Promise<GetCityResponse> {
  const query = `
    query ($name: String!) {
      city(name: $name) {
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
    body: JSON.stringify({ query, variables: { name } }),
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
      cities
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

export async function getNumberOfCities(continentId: string, searchTerm = ''): Promise<number> {
  if (continentId === 'none') {
    continentId = '';
  }
  const query = `
    query ($continentId: String!, $searchTerm: String!) {
      cityAmount(continentId: $continentId, searchTerm: $searchTerm)
    }
  `;

  try {
    const response = await fetch(`${SERVER_URL}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, variables: { continentId, searchTerm } }),
    });

    if (!response.ok) {
      console.error('Network response was not ok:', response.statusText);
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }

    const result = await response.json();

    if (result.errors) {
      console.error('GraphQL errors:', result.errors);
      throw new Error('Failed to fetch data from the GraphQL endpoint.');
    }

    return result.data.cityAmount ?? 0;
  } catch (error) {
    console.error('Error fetching city amount:', error);
    return 0;
  }
}
