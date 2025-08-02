import { UpdateComment, Comment } from 'types/entities/comment';
import { axios } from '../axios';

class CommentsAPI {
  async getAllComments() {
    return axios.get('/comments?_expand=user&_sort=id&_order=desc');
  }

  async addComment({ comment, articleId, userId }: Partial<Comment>) {
    return axios.post('/comments', {
      comment,
      articleId,
      userId,
    });
  }

  async deleteComment(commentId: number) {
    return axios.delete(`/comments/${commentId}`);
  }

  async updateComment({ id, comment }: UpdateComment) {
    return axios.patch(`/comments/${id}`, {
      comment,
    });
  }
}

const commentsAPI = new CommentsAPI();

export { commentsAPI };
