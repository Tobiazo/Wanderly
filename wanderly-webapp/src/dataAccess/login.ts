export const login = async ({ username, password }: { username: string; password: string }) => {
  const query = `
    mutation {
      login(username: "${username}", password: "${password}") {
        message
        user {
          id
          username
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

  return await response.json();
};
