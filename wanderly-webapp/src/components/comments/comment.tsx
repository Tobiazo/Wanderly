import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Comment } from '@/types/comment';
import { Button } from '../ui/button';
import { useAppDispatch } from '@/redux/hooks';
import { deleteCommentThunk } from '@/redux/features/comment/commentSlice';
import { useSession } from '@/hooks/useSession';
import { Star, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { CommentInput } from './commentField';

interface CommentDisplayProps {
  comment: Comment;
}

export function CommentDisplay({ comment }: CommentDisplayProps) {
  const dispatch = useAppDispatch();
  const { user } = useSession();
  const [isEditing, setIsEditing] = useState(false);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  return (
    <>
      {isEditing ? (
        <CommentInput
          cityName={comment.cityId}
          review={{ rating: comment.rating, description: comment.description, handleEditToggle }}
        />
      ) : (
        <Card className="dark:border-white">
          <CardHeader className="flex-row justify-between">
            <section>
              <CardTitle className="text-base sm:text-lg font-semibold">
                {comment.user.username}
                {comment.user.username === user?.username && <span className="font-normal">(You)</span>}
              </CardTitle>
              <CardDescription className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    fill={comment.rating >= star ? 'currentColor' : 'none'}
                    className={cn('transition-colors', comment.rating >= star ? 'text-yellow-500' : 'text-gray-300')}
                  />
                ))}
                <span className="sr-only">{comment.rating} out of 5 stars.</span>
              </CardDescription>
            </section>

            {user?.username === comment.user.username && (
              <section className="flex items-center gap-2">
                <Button variant="save" title="edit" onClick={handleEditToggle}>
                  <Edit2 size={16} />
                  <span className="mx-2">Edit</span>
                </Button>
                <Button
                  variant="danger"
                  size="icon"
                  onClick={() => dispatch(deleteCommentThunk({ commentId: comment.id }))}
                  title="delete"
                >
                  <Trash2 size={16} />
                </Button>
              </section>
            )}
          </CardHeader>
          <CardContent>{comment.description}</CardContent>
        </Card>
      )}
    </>
  );
}
