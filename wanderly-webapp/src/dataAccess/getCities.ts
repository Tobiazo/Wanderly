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
  minInhabitants = 0,
  maxInhabitants = 50000000,
  sortOrder: 'asc' | 'desc' = 'asc',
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
        minInhabitants: ${minInhabitants},
        maxInhabitants: ${maxInhabitants},
        orderBy: "${sortOrder}",
        ${searchTerm === '' && `searchTerm: "${searchTerm}"`}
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
            }
          continent {
            name
            }
          }
        }
        `;

  const response = await fetch('http://localhost:3001/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as GetCitiesResponse;
}

export async function getCity(name: string) {
  const query = `
    query {
      city
      (
        name: "${name}",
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
            }
          continent {
            name
            }
          }
        }
        `;

  const response = await fetch('http://localhost:3001/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as GetCityResponse;
}

export async function getAllCities() {
  const query = `
    query {
      city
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
            }
          continent {
            name
            }
          }
        }
        `;

  const response = await fetch('http://localhost:3001/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as GetAllCitiesResponse;
}
