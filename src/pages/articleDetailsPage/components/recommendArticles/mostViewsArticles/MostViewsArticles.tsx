import { ArticleCard } from 'components/articles/ArticleCard';
import { Article } from 'types/entities/article';

interface MostViewsArticlesProps {
  articles: Article[];
  className: string;
}

export function MostViewsArticles({ articles, className }: MostViewsArticlesProps) {
  const mostViewsArticles = [...articles].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <div className={className}>
      {mostViewsArticles.map((item) => (
        <ArticleCard key={item.id} article={item} />
      ))}
    </div>
  );
}
