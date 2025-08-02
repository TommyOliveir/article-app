export interface Rating {
  rating: number;
  articleId: number | null;
  userId: number;
  id: number;
}

export type RatingState = Partial<Rating>;
