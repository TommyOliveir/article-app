import { Skeleton } from 'components/skeleton/Skeleton';
import styles from '../articleList.module.scss';

export function ArticleListSkeleton() {
  return (
    <div className={styles.invisibleDiv}>
      <Skeleton count={1} width="100%" height={300} />
      <Skeleton count={1} width="100%" height={300} />
      <Skeleton count={1} width="100%" height={300} />
    </div>
  );
}
