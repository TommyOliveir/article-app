import { setupServer } from 'msw/node';
import {
  getArticleByIdHandler,
  allArticlesAPIHandler,
  authAPIHandler,
  commentsAPIHandler,
  ratingsAPIHandler,
} from '../config/API/mocks/handlers';

const handlers = [
  ...getArticleByIdHandler,
  ...allArticlesAPIHandler,
  ...authAPIHandler,
  ...commentsAPIHandler,
  ...ratingsAPIHandler,
];

export const server = setupServer(...handlers);
