import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppDispatch } from '@/redux/hooks';
import { createCommentThunk } from '@/redux/features/comment/commentSlice';
import { Star } from 'lucide-react';

interface CommentInputProps {
  cityName: string;
}

export function CommentInput({ cityName }: CommentInputProps) {
  const [description, setDescription] = useState<string>('');
  const [rating, setRating] = useState<number>(0);

  const dispatch = useAppDispatch();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (rating < 0 || rating > 5) return;
    dispatch(createCommentThunk({ description, rating, cityName }));
    setDescription('');
    setRating(0);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border bg-card text-card-foreground shadow-sm p-4 w-4/5 md:w-1/2 lg:w-1/2 dark:border-white"
    >
      <section>
        <Label>Rating</Label>
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <label key={star}>
              <input
                type="radio"
                name="rating"
                aria-label="rating"
                value={star}
                className="hidden"
                onChange={() => setRating(star)}
              />
              <Star
                className={`cursor-pointer ${rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
                size={24}
                fill={rating >= star ? 'currentColor' : 'none'}
              />
            </label>
          ))}
        </div>
      </section>
      <section>
        <Label htmlFor="description">Review</Label>
        <Input
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          className="border dark:border-white"
          placeholder="Enter your review"
        />
      </section>
      <Button type="submit">Submit</Button>
    </form>
  );
}
