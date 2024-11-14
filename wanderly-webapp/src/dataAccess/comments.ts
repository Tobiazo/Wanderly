import { SERVER_URL } from '@/lib/constant';
import { Comment } from '@/types/comment';

export async function getCommentsByCity(cityId: string): Promise<Comment[]> {
  const query = `
    query ($cityId: String!) {
      comments(cityId: $cityId) {
        id
        description
        cityId
        rating
        user {
          username
        }
      }
    }
  `;

  const results = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      query,
      variables: { cityId },
    }),
  });

  const response = await results.json();

  if (response.errors) {
    console.error('GraphQL Error:', response.errors);
    throw new Error('GraphQL query failed');
  }

  if (!response.data || !response.data.comments) {
    throw new Error('Invalid response format');
  }

  return response.data.comments;
}

export async function createComment({
  description,
  rating,
  cityName,
}: {
  description: string;
  rating: number;
  cityName: string;
}): Promise<Comment> {
  const query = `
    mutation ($description: String!, $rating: Int!, $cityName: String!) {
      createComment(description: $description, rating: $rating, cityName: $cityName) {
        id
        description
        rating
        cityId
        user {
          username
        }
      }
    }
  `;

  const results = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      query,
      variables: { description, rating, cityName },
    }),
  });

  const response = await results.json();

  if (response.errors) {
    console.error('GraphQL Error:', response.errors);
    throw new Error('GraphQL mutation failed');
  }

  if (!response.data || !response.data.createComment) {
    throw new Error('Invalid response format');
  }

  return response.data.createComment;
}

export async function deleteComment(commentId: number): Promise<boolean> {
  const query = `
    mutation ($commentId: Int!) {
      deleteComment(commentId: $commentId)
    }
  `;

  const results = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      query,
      variables: { commentId },
    }),
  });

  const response = await results.json();

  if (response.errors) {
    console.error('GraphQL Error:', response.errors);
    throw new Error('GraphQL mutation failed');
  }

  if (typeof response.data.deleteComment !== 'boolean') {
    throw new Error('Invalid response format');
  }

  return response.data.deleteComment;
}

export async function updateComment({
  description,
  rating,
  cityName,
}: {
  description: string;
  rating: number;
  cityName: string;
}): Promise<Comment> {
  const query = `
    mutation ($description: String!, $rating: Int!, $cityName: String!) {
      updateComment(description: $description, rating: $rating, cityName: $cityName) {
        id
        description
        rating
        cityId
        user {
          username
        }
      }
    }
  `;

  const results = await fetch(`${SERVER_URL}/graphql`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      query,
      variables: { description, rating, cityName },
    }),
  });

  const response = await results.json();

  if (response.errors) {
    console.error('GraphQL Error:', response.errors);
    throw new Error('GraphQL mutation failed');
  }

  if (!response.data || !response.data.updateComment) {
    throw new Error('Invalid response format');
  }

  return response.data.updateComment;
}
