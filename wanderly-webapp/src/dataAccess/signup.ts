export const signup = async (credentials: { username: string; password: string }) => {
  return fetch('https://localhost:4000/signup', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify(credentials),
  });
};
