import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { getArticle, updateArticleViews } from 'store/slices/articleSlice';
import { getAllRatings } from 'store/slices/ratingSlice';
import { CreateComment } from 'components/comments/createComment/CreateComment';
import { useAppDispatch, useAppSelector } from 'store/hooks';
import { Comments } from 'components/comments/Comments';
import { getAllComments } from 'store/slices/commentSlice';
import { Ratings } from './components/ratings/Ratings';
import { CreatorInfo } from './components/creatorInfo/CreatorInfo';
import { ArticleDetailsSkeleton } from './components/skeleton/articleDetailsSkeletons/ArticleDetailsSkeleton';
import { RecommendArticles } from './components/recommendArticles/RecommendArticles';
import styles from './articleDetailsPage.module.scss';

export function ArticleDetailsPage() {
  const dispatch = useAppDispatch();
  const articles = useAppSelector((state) => state.article.articles);

  const loading = useAppSelector((state) => state.article.loading);
  const user = useAppSelector((state) => state.user.user);
  const params = useParams();
  const articleId = Number(params.id);
  const currentArticle = useAppSelector((state) => state.article.selectedArticle);

  useEffect(() => {
    dispatch(getArticle({ articleId }));
    dispatch(updateArticleViews({ articleId }));
    dispatch(getAllRatings());
    dispatch(getAllComments());
  }, [articleId, dispatch]);

  if (loading || !articles) return <ArticleDetailsSkeleton />;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h3>{currentArticle?.title}</h3>
        <Link to="/">Go Back</Link>
      </div>

      <CreatorInfo currentArticle={currentArticle} />

      <div className={styles.description}>
        <h3>{currentArticle?.title}</h3>
        <p>{currentArticle?.description}</p>
      </div>

      <h3>We recommend you:</h3>

      <RecommendArticles
        tags={currentArticle?.tags || ''}
        currentArticleId={currentArticle?.id || null}
        articles={articles || []}
        className={styles.recomendedArticles}
      />

      <div className={styles.ratingContainer}>
        <h3>Rate this post:</h3>
        <Ratings />
      </div>

      {user && <CreateComment />}

      <Comments />
    </div>
  );
}
