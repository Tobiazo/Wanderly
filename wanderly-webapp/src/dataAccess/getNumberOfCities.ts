import { SERVER_URL } from '@/lib/constant';

export async function getNumberOfCities(
  continent = '',
  searchTerm = '',
): Promise<number> {
  
  if (continent === 'none') {
    continent = '';
  }
  const query = `
    query {
      cityAmount(continentId: "${continent}", searchTerm: "${searchTerm}")
    }
  `;

  try {
    const response = await fetch(`${SERVER_URL}/graphql`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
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
