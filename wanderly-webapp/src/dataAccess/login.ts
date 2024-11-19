import { SERVER_URL } from '@/lib/constant';
import { User } from '@/types/user';

interface LoginResponse {
  data: {
    login: User | null;
  };
  errors?: {
    message: string;
  }[];
}

export const login = async ({ username, password }: { username: string; password: string }) => {
  const query = `
    mutation Login($username: String!, $password: String!) {
      login(username: $username, password: $password) {
        id
        username
        wantToVisitCity {
          name
          image
          country {
            name
            isocode
            continentId
          }
        }
        visitedCity {
          name
          image
          country {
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
    body: JSON.stringify({
      query,
      variables: { username, password },
    }),
  });

  return (await response.json()) as LoginResponse;
};
