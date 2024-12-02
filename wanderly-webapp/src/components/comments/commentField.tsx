import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Form, FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from '@/components/ui/form';
import { useAppDispatch } from '@/redux/hooks';
import { createCommentThunk, updateCommentThunk } from '@/redux/features/comment/commentSlice';
import { Star } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

interface CommentInputProps {
  cityName: string;
  review?: {
    rating: number;
    description: string;
    handleEditToggle: () => void;
  };
}

const formSchema = z.object({
  rating: z
    .number()
    .min(1, {
      message: 'You have to give a rating between 1 and 5',
    })
    .max(5, {
      message: 'You have to give a rating between 1 and 5',
    }),
  description: z.string(),
});

export function CommentInput({ cityName, review }: CommentInputProps) {
  const dispatch = useAppDispatch();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      rating: review?.rating ?? 0,
      description: review?.description ?? '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const submitValues = { cityName, ...values };
    if (review) {
      dispatch(updateCommentThunk(submitValues));
      review.handleEditToggle();
    } else {
      dispatch(createCommentThunk(submitValues));
    }
  }

  return (
    <Card className="dark:border-white">
      <CardHeader>
        <CardTitle>Review of {cityName}</CardTitle>
        <CardDescription className="sr-only">
          {review ? <>Update your review of {cityName}</> : <>Leave a review for {cityName}</>}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rating</FormLabel>
                  <FormControl>
                    <RadioGroup
                      className="flex gap-1"
                      onValueChange={(value) => field.onChange(Number(value))}
                      defaultValue={String(field.value)}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FormControl key={star}>
                          <Label>
                            <RadioGroupItem value={String(star)} className="hidden" />
                            <Star
                              className={cn(
                                'cursor-pointer',
                                form.getValues().rating >= star ? 'text-yellow-500' : 'text-gray-300',
                              )}
                              size={24}
                              fill={form.getValues().rating >= star ? 'currentColor' : 'none'}
                            />
                          </Label>
                        </FormControl>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormDescription className="sr-only">This is your rating of {cityName}.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              data-cy="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Review</FormLabel>
                  <FormControl>
                    <Textarea className="resize-none" placeholder="Enter your review" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
