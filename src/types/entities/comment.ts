import { User } from './user';

export interface Comment {
  user: User;
  comment: string;
  articleId: number;
  userId: number;
  id: number | null;
}

export type UpdateComment = Partial<Comment>;

export type DeleteComment = Pick<Comment, 'id'>;
