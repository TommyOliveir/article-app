import LoadingSkeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

interface SkeletonProps {
  count: number;
  width: number | string;
  height: number | string;
}

export function Skeleton({ count, width, height }: SkeletonProps) {
  return (
    <div>
      <LoadingSkeleton count={count} width={width} height={height} />
    </div>
  );
}
