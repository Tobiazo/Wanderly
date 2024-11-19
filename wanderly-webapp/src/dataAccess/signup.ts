import { SERVER_URL } from '@/lib/constant';

export const signup = async ({ username, password }: { username: string; password: string }) => {
  const query = `
    mutation ($username: String!, $password: String!) {
      signup (username: $username, password: $password) {
        id
        username
      }
    }
  `;

  const response = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ query, variables: { username, password } }),
  });

  return await response.json();
};
