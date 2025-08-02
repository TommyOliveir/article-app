import { useEffect } from 'react';
import { getAllComments } from 'store/slices/commentSlice';
import { getAllRatings } from 'store/slices/ratingSlice';
import { getAllArticles } from 'store/slices/articleSlice';
import { useAppDispatch, useAppSelector } from 'store/hooks';

export function useArticleData() {
  const dispatch = useAppDispatch();
  const articles = useAppSelector((state) => state.article.articles);
  const loading = useAppSelector((state) => state.article.loading);

  useEffect(() => {
    dispatch(getAllArticles({}));
    dispatch(getAllRatings());
    dispatch(getAllComments());
  }, [dispatch]);

  return { articles, loading };
}
