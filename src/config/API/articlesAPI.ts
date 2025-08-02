import { Article, CreateArticleProps } from 'types/entities/article';
import { axios } from '../axios';

class ArticlesAPI {
  async createArticleAPI(values: CreateArticleProps) {
    const isoFormatedDate = new Date().toISOString();

    return axios.post('/articles', {
      title: values.title,
      tags: values.tags,
      imageURL: values.imageURL,
      description: values.description,
      userId: values.userId,
      dateCreated: isoFormatedDate,
      views: 0,
    });
  }

  async getAllArticlesAPI({ page }: { page?: number } = {}) {
    if (page) {
      return axios.get(`/articles?_expand=user&_page=${page}&_limit=9`);
    }
    return axios.get('/articles?_expand=user');
  }

  async getArticleByIdAPI({ id }: Pick<Article, 'id'>) {
    return axios.get(`/articles/${id}/?_expand=user`);
  }

  async updateArticleViewsAPI({ id, views }: Pick<Article, 'id' | 'views'>) {
    return axios.patch(`/articles/${id}`, {
      views,
    });
  }
}

const articlesAPI = new ArticlesAPI();

export { articlesAPI };
