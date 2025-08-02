import Skeleton from 'react-loading-skeleton';
import styles from './createInfoSkeleton.module.scss';

export function CreatorInfoSkeleton() {
  return (
    <div className={styles.skeleton}>
      <div>
        <Skeleton circle width={60} height={60} />
      </div>
      <Skeleton count={2} width={300} />
    </div>
  );
}
