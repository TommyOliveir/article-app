import { filterRelatedArticles } from 'utils/utils';
import { Article } from 'types/entities/article';
import { MostViewsArticles } from './mostViewsArticles/MostViewsArticles';
import { FeaturedAricles } from './featuredArticles/FeaturedAricles';

interface RecommendArticlesProps {
  tags: string;
  articles: Article[];
  className: string;
  currentArticleId: number | null;
}

export function RecommendArticles({ tags, articles, className, currentArticleId }: RecommendArticlesProps) {
  const filteredArticles = filterRelatedArticles(articles, tags, currentArticleId);

  return (
    <div className={className}>
      {filteredArticles.length > 0 ? (
        <FeaturedAricles articles={articles} tags={tags} />
      ) : (
        <MostViewsArticles articles={articles} className={className} />
      )}
    </div>
  );
}
