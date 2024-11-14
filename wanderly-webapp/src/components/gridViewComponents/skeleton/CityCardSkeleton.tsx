import { Skeleton } from '@/components/ui/skeleton';

const CityCardSkeleton = () => (
  <div
    className="relative w-7/8 h-64 p-3 m-1 rounded-xl text-white"
    style={{
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}
  >
    <div className="absolute inset-0 bg-gray-300 rounded-xl"></div>
    <div className="h-4/5 m-1 relative flex flex-col gap-2">
      <Skeleton className="h-6 w-3/5 rounded" />
      <Skeleton className="h-4 w-2/5 rounded ml-4" />
    </div>
    <Skeleton className="relative h-10 w-24 rounded bg-gray-400 mt-2" />
  </div>
);

export default CityCardSkeleton;
