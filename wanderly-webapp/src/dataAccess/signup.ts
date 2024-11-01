export const signup = async ({ username, password }: { username: string; password: string }) => {
  const query = `
    mutation {
      signup(username: "${username}", password: "${password}") {
        id
        username
      }
    }
  `;

  const response = await fetch('http://localhost:3001/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify({ query }),
  });

  return await response.json();
};
