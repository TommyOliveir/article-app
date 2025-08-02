import { Rating } from 'types/entities/rating';
import { axios } from '../axios';

class RatingsAPI {
  async getAllRatings() {
    return axios.get('/ratings?_expand=user');
  }

  async addArticleRating({ rating, articleId, userId }: Partial<Rating>) {
    return axios.post('/ratings', {
      rating,
      articleId,
      userId,
    });
  }
}

const ratingsAPI = new RatingsAPI();

export { ratingsAPI };
