import { Skeleton } from 'components/skeleton/Skeleton';
import { CreatorInfoSkeleton } from '../creatorInfoSkeleton/CreatorInfoSkeleton';
import styles from './articleDetailsSkeletons.module.scss';

export function ArticleDetailsSkeleton() {
  return (
    <div className={styles.skeletons}>
      <Skeleton count={1} width={900} height={50} />
      <CreatorInfoSkeleton />
      <Skeleton count={1} width={900} height={300} />
      <Skeleton count={1} width={900} height={300} />
      <Skeleton count={1} width={400} height={50} />
      <Skeleton count={1} width={900} height={60} />
      <Skeleton count={3} width={900} height={150} />
    </div>
  );
}
