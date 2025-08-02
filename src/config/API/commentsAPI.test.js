import { commentsAPI } from './commentsAPI';

describe('commentsAPI', () => {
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

  const mockComment = {
    comment: 'reinderr comment eeddff',
    articleId: 2,
    userId: 1,
    id: 5,
  };

  describe('getAllComments', () => {
    test('should return all comments', async () => {
      const response = await commentsAPI.getAllComments();

      expect(response.data).toEqual(mockComments);
    });
  });

  describe('addComment', () => {
    test('should return comment data', async () => {
      const response = await commentsAPI.addComment(mockComment);

      expect(response.data).toEqual(mockComment);
    });
  });

  describe('deleteComment', () => {
    test('should not return deleted comment', async () => {
      const response = await commentsAPI.deleteComment(5);

      expect(response.data).not.toContain(expect.objectContaining({ Id: 5 }));
    });
  });

  describe('updateComment', () => {
    test('should return updated comments', async () => {
      const response = await commentsAPI.updateComment(5);
      expect(response.data).toEqual({
        id: 5,
        content: 'This is the updated comment content',
      });
    });
  });
});
