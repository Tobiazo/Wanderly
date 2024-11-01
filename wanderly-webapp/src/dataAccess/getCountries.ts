import { SERVER_URL } from '@/lib/constant';
import { Country } from '@/types/country';

export async function getCountries(): Promise<Country[]> {
  const query = `{
      countries {
        name,
        latitude,
        longtitude
    }
  }
  `;
  const results = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      query: query,
    }),
  });

  const response = await results.json();

  if (response.errors) {
    console.error('GraphQL Error:', response.errors);
    throw new Error('GraphQL query failed');
  }

  if (!response.data || !response.data.countries) {
    throw new Error('Invalid response format');
  }

  return response.data.continents;
}
