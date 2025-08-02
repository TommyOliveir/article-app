import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from 'store/hooks';
import { getAllArticles, reset } from 'store/slices/articleSlice';
import { Error } from 'components/error/Error';
import { Button } from 'components/button/Button';
import ReloadIcon from 'assets/images/reload.svg';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver/useIntersectionObserver';
import { ArticleCard } from '../ArticleCard';
import styles from './articleList.module.scss';
import { ArticleListSkeleton } from './skeleton/ArticleListSkeleton';

export function ArticleList() {
  const articles = useAppSelector((state) => state.article.articles);
  const error = useAppSelector((state) => state.article.error);
  const [page, setPage] = useState(1);

  const dispatch = useAppDispatch();

  const ref = useRef(null);
  const onScreen = useIntersectionObserver(ref, { threshold: 0.5 });

  const handleClick = () => {
    dispatch(getAllArticles({ pageNumber: 1 }));
  };

  useEffect(() => {
    dispatch(reset());
  }, []);

  useEffect(() => {
    if (onScreen) {
      setPage((prev) => prev + 1);
      dispatch(getAllArticles({ pageNumber: page }));
    }
  }, [onScreen]);

  if (error && !articles.length) {
    return (
      <Error message="Ooops... Something went wrong, try again">
        <Button onClick={handleClick}>
          <ReloadIcon width={30} height={20} /> Reload
        </Button>
      </Error>
    );
  }

  return (
    <div className={styles.articleList}>
      {articles.map((item) => (
        <ArticleCard key={item.id} article={item} />
      ))}
      <div className={styles.invisibleDiv} ref={ref} data-testid="scrollable-content">
        {!onScreen && <ArticleListSkeleton />}
      </div>
    </div>
  );
}
