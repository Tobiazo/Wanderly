interface UpdateResponse {
  data: {
    updateSuccess: boolean;
  };
  errors?: {
    message: string;
  }[];
}

export const updateWantToVisitCity = async (cityName: string) => {
  const query = `
        mutation {
        updateWantToVisitCity(wantToVisitCityName: "${cityName}")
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

  return (await response.json()) as UpdateResponse;
};
