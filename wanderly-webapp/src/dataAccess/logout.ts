import { SERVER_URL } from '@/lib/constant';

export const logout = async () => {
  const query = `
    mutation {
      logout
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

  return await response.json();
};
