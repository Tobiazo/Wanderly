import { Continent } from '@/types/continent';

export async function getContinents(): Promise<Continent[]> {
  const query = `{
      continents {
        name
    }
  }
  `;
  const results = await fetch('http://localhost:4000/graphql', {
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
  console.log('Full GraphQL Response:', response);

  if (response.errors) {
    console.error('GraphQL Error:', response.errors); // Log GraphQL errors
    throw new Error('GraphQL query failed');
  }

  if (!response.data || !response.data.continents) {
    throw new Error('Invalid response format');
  }

  return response.data.continents;
}
