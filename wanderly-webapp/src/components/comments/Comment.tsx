import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Comment } from '@/types/comment';
import { Button } from '../ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppDispatch } from '@/redux/hooks';
import { deleteCommentThunk, updateCommentThunk } from '@/redux/features/comment/commentSlice';
import { useSession } from '@/hooks/useSession';
import { Star, Trash2, Edit2, Save } from 'lucide-react';
import { useState } from 'react';

interface CommentDisplayProps {
  comment: Comment;
}

export function CommentDisplay({ comment }: CommentDisplayProps) {
  const dispatch = useAppDispatch();
  const { user } = useSession();
  const [isEditing, setIsEditing] = useState(false);
  const [editedDescription, setEditedDescription] = useState(comment.description);
  const [editedRating, setEditedRating] = useState(comment.rating);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    setEditedDescription(comment.description);
    setEditedRating(comment.rating);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    if (editedRating < 0 || editedRating > 5) return;
    dispatch(updateCommentThunk({ description: editedDescription, rating: editedRating, cityName: comment.cityId }));
    setIsEditing(false);
  };

  return (
    <Card className="p-4 space-y-2 w-full border-2 dark:border-white">
      <CardHeader>
        <section className="flex items-end w-full justify-between align-center ">
          <div className="flex-col">
            <CardTitle className="text-lg font-semibold">
              {comment.user.username}{' '}
              {comment.user.username === user?.username && <span className="font-normal">(You)</span>}
            </CardTitle>
            {!isEditing ? (
              <CardDescription className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    fill={comment.rating >= star ? 'currentColor' : 'none'}
                    className={`transition-colors ${comment.rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
                  />
                ))}
                ({comment.rating})
              </CardDescription>
            ) : (
              <div>
                <Label>Rating</Label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <label key={star}>
                      <input
                        type="radio"
                        name={`rating-${comment.id}`}
                        value={star}
                        checked={editedRating === star}
                        onChange={() => setEditedRating(star)}
                        className="hidden"
                      />
                      <Star
                        className={`cursor-pointer ${editedRating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
                        size={20}
                        fill={editedRating >= star ? 'currentColor' : 'none'}
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {user?.username === comment.user.username && (
            <div className="flex items-center space-x-2">
              {isEditing ? (
                <Button variant="save" onClick={handleSave}>
                  <Save /> Save
                </Button>
              ) : (
                <Button variant="save" onClick={handleEditToggle}>
                  <Edit2 /> Edit
                </Button>
              )}
              <Button variant="danger" onClick={() => dispatch(deleteCommentThunk({ commentId: comment.id }))}>
                <Trash2 />
              </Button>
            </div>
          )}
        </section>
      </CardHeader>
      <CardContent>
        {!isEditing ? (
          <p>{comment.description}</p>
        ) : (
          <form onSubmit={handleSave} className="space-y-2">
            <Label htmlFor="edit-description">Edit Description</Label>
            <Input
              id="edit-description"
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              required
            />
          </form>
        )}
      </CardContent>
    </Card>
  );
}
