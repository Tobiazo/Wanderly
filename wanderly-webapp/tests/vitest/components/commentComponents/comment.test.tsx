// CommentDisplay.test.tsx
import { render, screen } from '@testing-library/react';
import { CommentDisplay } from '@/components/comments/comment';
import { describe, expect, test } from 'vitest';
import '@testing-library/jest-dom';
import { store } from '@/redux/store';
import { Provider } from 'react-redux';

describe('CommentDisplay', () => {
  const mockComment = {
    id: 1,
    rating: 4,
    description: 'This is a wonderful city to visit!',
    cityId: 'city123',
    user: {
      userId: 'user1',
      username: 'TestUser',
    },
  };

  test('renders comment information correctly', () => {
    render(
      <Provider store={store}>
        <CommentDisplay comment={mockComment} />
      </Provider>,
    );

    expect(screen.getByText(/TestUser/i)).toBeInTheDocument();

    expect(screen.getByText(/This is a wonderful city to visit!/i)).toBeInTheDocument();
  });
});
