import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

const CityListItemSkeleton = () => {
  return (
    <Card className="flex flex-col md:flex-row dark:bg-gray-950 animate-pulse">
      <Skeleton className="md:h-64 md:w-80 md:min-w-80 rounded-t md:rounded-none md:rounded-l object-cover" />

      <article>
        <CardHeader className="text-xl font-semibold">
          <Skeleton className="h-6 w-3/4 rounded" />
        </CardHeader>

        <CardContent className="flex flex-col gap-2">
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-5/6 rounded" />
          <Skeleton className="h-4 w-2/3 rounded" />
        </CardContent>

        <CardFooter>
          <Skeleton className="h-10 w-24 rounded" />
        </CardFooter>
      </article>
    </Card>
  );
};

export default CityListItemSkeleton;
