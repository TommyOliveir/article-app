import { format } from 'date-fns';
import { Article } from 'types/entities/article';
import { AxiosError } from 'axios';

export function capitalizeFirstLetter(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function formatDateToFns(date: string) {
  const fnsFormatedDate = format(date, 'HH:mm dd.MM.yy');
  return fnsFormatedDate;
}

export function filterRelatedArticles(articles: Article[], tags: string, currentArticleId?: number | null) {
  const articleFirstTag = tags?.split(', ')[0];
  return articles
    .filter((article) => article.tags.split(', ').includes(articleFirstTag) && article.id !== currentArticleId)
    .slice(0, 3);
}

export const isAxiosError = (error: unknown): error is AxiosError => error instanceof AxiosError;

export const isErrorLoggable = (error: unknown): error is AxiosError<null, string> => {
  if (!isAxiosError(error)) return false;

  return typeof error.response?.data === 'string';
};
