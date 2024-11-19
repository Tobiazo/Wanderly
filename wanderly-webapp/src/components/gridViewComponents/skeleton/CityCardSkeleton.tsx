import { Skeleton } from '@/components/ui/skeleton';

const CityCardSkeleton = () => (
  <article className="relative w-7/8 h-64 p-3 m-1 rounded-xl">
    <Skeleton className="absolute inset-0 w-full h-full rounded-xl bg-black/20 dark:bg-black/40" />
    <section className="relative h-4/5 m-1 flex flex-col gap-2 z-10">
      <Skeleton className="h-6 w-3/5 rounded" />
      <Skeleton className="h-4 w-2/5 rounded ml-4" />
    </section>
    <Skeleton className="relative h-10 w-24 rounded mt-2 z-10" />
  </article>
);

export default CityCardSkeleton;
