import { User } from './user';

export interface Article {
  title: string;
  tags: string;
  imageURL: string;
  description: string;
  userId: number | null;
  dateCreated: string;
  views: number;
  id: number | null;
  user?: User;
}

export type ArticleId = Pick<Article, 'id'>;

export type CreateArticleProps = Omit<Article, 'id'>;
