import { articlesAPI } from './articlesAPI';

describe('ArticleApi', () => {
  describe('getArticleByIdAPI', () => {
    test('should return list of articles', async () => {
      const response = await articlesAPI.getArticleByIdAPI({ articleId: 1 });

      expect(response.data).toEqual({
        title: 'Rock collection',
        tags: 'nature, rock,  calm',
        imageURL: 'https://cdn.pixabay.com/photo/2024/01/05/16/04/rocks-8489732_640.jpg',
        description:
          'Look for at least 10 rocks in different places, like a playground, park, beach, or along a lake or river. Avoid collecting from places like gravel pits or ...',
        userId: 1,
        dateCreated: '2024-02-21T11:52:40.150Z',
        views: 598,
        id: 1,
      });
    });
  });
});
