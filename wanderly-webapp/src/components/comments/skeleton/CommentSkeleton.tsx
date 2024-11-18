import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const CommentDisplaySkeleton = () => {
  return (
    <Card className="p-4 space-y-2 w-full animate-pulse">
      <CardHeader>
        <section className="flex items-end w-full justify-between align-center">
          <section className="flex-col">
            <CardTitle className="text-lg font-semibold">
              <Skeleton className="h-6 w-1/2 rounded" />
            </CardTitle>
            <CardDescription className="flex items-center space-x-1 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <Skeleton key={star} className="h-5 w-5 rounded-full" />
              ))}
              <Skeleton className="h-5 w-8 ml-2" />
            </CardDescription>
          </section>
        </section>
      </CardHeader>
      <CardContent>
        <section className="space-y-2">
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-5/6 rounded" />
          <Skeleton className="h-4 w-4/5 rounded" />
        </section>
      </CardContent>
    </Card>
  );
};

export default CommentDisplaySkeleton;
