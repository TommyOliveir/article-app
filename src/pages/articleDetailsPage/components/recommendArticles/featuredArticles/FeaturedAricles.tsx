import { ArticleCard } from 'components/articles/ArticleCard';
import { filterRelatedArticles } from 'utils/utils';
import { Article } from 'types/entities/article';
import styles from './featuredArticles.module.scss';

interface FeaturedAriclesProps {
  articles: Article[];
  tags: string;
  currentArticleId?: number;
}

export function FeaturedAricles({ articles, tags, currentArticleId }: FeaturedAriclesProps) {
  const filteredArticles = filterRelatedArticles(articles, tags, currentArticleId);

  const featuredArticles = filteredArticles.map((item) => <ArticleCard key={item.id} article={item} />);

  return <div className={styles.featured}>{featuredArticles.length > 0 && featuredArticles}</div>;
}
