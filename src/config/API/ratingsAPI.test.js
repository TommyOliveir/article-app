import { ratingsAPI } from './ratingsAPI';

describe('ratingsAPI', () => {
  describe('getAllRatings', () => {
    test('should return all ratings', async () => {
      const response = await ratingsAPI.getAllRatings();

      expect(response.data).toEqual([
        {
          rating: 5,
          articleId: 3,
          userId: 1,
          id: 1,
        },
        {
          rating: 4.5,
          articleId: 3,
          userId: 1,
          id: 2,
        },
      ]);
    });
  });

  describe('addArticleRating', () => {
    test('should return added rating', async () => {
      const expectedData = { rating: 5, articleId: 1, userId: 1 };
      const response = await ratingsAPI.addArticleRating(expectedData);

      expect(response.data).toEqual(expect.objectContaining({ rating: 5 }));
    });
  });
});
