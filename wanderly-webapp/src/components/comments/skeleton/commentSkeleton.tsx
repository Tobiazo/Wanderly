import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const CommentDisplaySkeleton = () => {
  return (
    <Card className="p-4 space-y-2 w-full animate-pulse">
      <CardHeader className="flex w-full justify-between align-center">
        <Skeleton className="h-6 w-1/2 rounded" />
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Skeleton key={star} className="h-5 w-5 rounded-full" />
          ))}
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-5/6 rounded" />
        <Skeleton className="h-4 w-4/5 rounded" />
      </CardContent>
    </Card>
  );
};

export default CommentDisplaySkeleton;
