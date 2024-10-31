import { User } from '@/types/user';

interface UserResponse {
  data: {
    user: User | null;
  };
  errors?: {
    message: string;
  }[];
}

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
        }
        visitedCity{
        latitude
        longitude
        name
        }
      }
    }
  `;

  const response = await fetch('http://localhost:4000/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ query }),
  });

  return (await response.json()) as UserResponse;
};
