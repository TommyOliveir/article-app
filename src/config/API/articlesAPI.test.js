import { articlesAPI } from './articlesAPI';

describe('ArticlesAPI', () => {
  describe('createArticle', () => {
    const expectedData = {
      title: 'Rock collection',
      tags: 'nature, rock,  calm',
      imageURL: 'https://cdn.pixabay.com/photo/2024/01/05/16/04/rocks-8489732_640.jpg',
      description:
        'Look for at least 10 rocks in different places, like a playground, park, beach, or along a lake or river. Avoid collecting from places like gravel pits or ...',
      userId: 1,
      dateCreated: '2024-02-21T11:52:40.150Z',
      views: 602,
      id: 1,
    };

    test('should make a successful POST request', async () => {
      const response = await articlesAPI.createArticleAPI(expectedData);

      expect(response.data).toEqual(expect.objectContaining(expectedData));
    });
  });

  describe('getAllArticles', () => {
    test('should return list of articles', async () => {
      const response = await articlesAPI.getAllArticlesAPI();

      expect(response.data).toEqual([
        {
          title: 'Rock collection',
          tags: 'nature, rock,  calm',
          imageURL: 'https://cdn.pixabay.com/photo/2024/01/05/16/04/rocks-8489732_640.jpg',
          description:
            'Look for at least 10 rocks in different places, like a playground, park, beach, or along a lake or river. Avoid collecting from places like gravel pits or ...',
          userId: 1,
          dateCreated: '2024-02-21T11:52:40.150Z',
          views: 602,
          id: 1,
        },
        {
          title: 'Reindeer',
          tags: 'animal, snow, nature',
          imageURL: 'https://cdn.pixabay.com/photo/2024/01/19/11/19/animal-8518802_640.png',
          description:
            'The reindeer or caribou (Rangifer tarandus) is a species of deer with circumpolar distribution, native to Arctic, subarctic, tundra, boreal, and mountainous ...',
          userId: 1,
          dateCreated: '2024-02-21T12:00:02.754Z',
          views: 71,
          id: 2,
        },
        {
          title: 'Lone Wolf',
          tags: 'animal, snow, wolf',
          imageURL: 'https://cdn.pixabay.com/photo/2019/09/17/14/24/wolf-4483675_640.jpg',
          description:
            'The wolf also known as the gray wolf or grey wolf, is a large canine native to Eurasia and North America. More than thirty subspecies of Canis lupus have ...',
          userId: 1,
          dateCreated: '2024-02-21T13:07:53.441Z',
          views: 13,
          id: 3,
        },
      ]);
    });
  });

  describe('updateArticleViews', () => {
    const expectedData = {
      articleId: 1,
      views: 5,
    };

    test('should make a successful patch request', async () => {
      const response = await articlesAPI.updateArticleViewsAPI(expectedData);

      expect(response.data).toEqual(expect.objectContaining({ views: 5 }));
    });
  });
});
