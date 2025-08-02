import { rest } from 'msw';

export const getArticleByIdHandler = [
  rest.get('http://localhost:3000/articles/:id/', (req, res, ctx) =>
    res(
      ctx.json({
        title: 'Rock collection',
        tags: 'nature, rock,  calm',
        imageURL: 'https://cdn.pixabay.com/photo/2024/01/05/16/04/rocks-8489732_640.jpg',
        description:
          'Look for at least 10 rocks in different places, like a playground, park, beach, or along a lake or river. Avoid collecting from places like gravel pits or ...',
        userId: 1,
        dateCreated: '2024-02-21T11:52:40.150Z',
        views: 598,
        id: 1,
      })
    )
  ),
];

export const allArticlesAPIHandler = [
  rest.post('http://localhost:3000/articles', (req, res, ctx) =>
    res(
      ctx.json({
        title: 'Rock collection',
        tags: 'nature, rock,  calm',
        imageURL: 'https://cdn.pixabay.com/photo/2024/01/05/16/04/rocks-8489732_640.jpg',
        description:
          'Look for at least 10 rocks in different places, like a playground, park, beach, or along a lake or river. Avoid collecting from places like gravel pits or ...',
        userId: 1,
        dateCreated: '2024-02-21T11:52:40.150Z',
        views: 602,
        id: 1,
      })
    )
  ),
  rest.get('http://localhost:3000/articles', (req, res, ctx) =>
    res(
      ctx.json([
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
      ])
    )
  ),

  rest.patch('http://localhost:3000/articles/:articleId', (req, res, ctx) =>
    res(
      ctx.json({
        articleId: 1,
        views: 5,
      })
    )
  ),
];

export const authAPIHandler = [
  rest.post('http://localhost:3000/register', (req, res, ctx) =>
    res(
      ctx.json({
        email: 'test2@gmail.om',
        password: 'password',
        username: 'wertywerty',
        dob: '1991-02-28',
        gender: 'male',
        id: 4,
      })
    )
  ),
  rest.post('http://localhost:3000/login', (req, res, ctx) =>
    res(
      ctx.json({
        email: 'test2@gmail.om',
        password: 'password',
      })
    )
  ),
];

const mockComments = [
  {
    comment: 'reinderr comment eeddff',
    articleId: 2,
    userId: 1,
    id: 5,
  },
  {
    comment: 'rock keanu',
    articleId: 1,
    userId: 2,
    id: 7,
  },
  {
    comment: 'rock keanu 2',
    articleId: 1,
    userId: 2,
    id: 8,
  },
];

export const commentsAPIHandler = [
  rest.get('http://localhost:3000/comments', (req, res, ctx) => res(ctx.json(mockComments))),

  rest.post('http://localhost:3000/comments', (req, res, ctx) =>
    res(
      ctx.json({
        comment: 'reinderr comment eeddff',
        articleId: 2,
        userId: 1,
        id: 5,
      })
    )
  ),

  rest.delete('http://localhost:3000/comments/:commentId', (req, res, ctx) =>
    res(
      ctx.json([
        {
          comment: 'rock keanu',
          articleId: 1,
          userId: 2,
          id: 7,
        },
        {
          comment: 'rock keanu 2',
          articleId: 1,
          userId: 2,
          id: 8,
        },
      ])
    )
  ),

  rest.patch('http://localhost:3000/comments/:commentId', (req, res, ctx) =>
    res(
      ctx.json({
        id: 5,
        content: 'This is the updated comment content',
      })
    )
  ),
];

export const ratingsAPIHandler = [
  rest.get('http://localhost:3000/ratings', (req, res, ctx) =>
    res(
      ctx.json([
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
      ])
    )
  ),
  rest.post('http://localhost:3000/ratings', (req, res, ctx) => res(ctx.json({ rating: 5, articleId: 1, userId: 1 }))),
];
