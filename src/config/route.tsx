import { Route, createBrowserRouter, createRoutesFromElements } from 'react-router-dom';
import { ArticleList } from 'components/articles/articleList/ArticleList';
import { CreateArticle } from 'pages/createArticle/CreateArticle';
import { ArticleDetailsPage } from 'pages/articleDetailsPage/ArticleDetailsPage';
import { RegistrationPage } from '../pages/registration/RegistrationPage';
import { NotFoundPage } from '../pages/notFoundPage/NotFoundPage';
import { APPLICATION_ROUTES } from '../routes/constants';
import { Layout } from '../layout/Layout';

export const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path={APPLICATION_ROUTES.home} element={<Layout />}>
        <Route index element={<ArticleList />} />
        <Route path={APPLICATION_ROUTES.about} element={<h1>about</h1>} />
        <Route path={APPLICATION_ROUTES.profile} element={<h1>profile</h1>} />
        <Route path={APPLICATION_ROUTES.createArticle} element={<CreateArticle />} />
        <Route path={APPLICATION_ROUTES.logout} element={<h1>logout</h1>} />
        <Route path={APPLICATION_ROUTES.allPosts} element={<h1>allposts</h1>} />
        <Route path={APPLICATION_ROUTES.ITPost} element={<h1>IT Posts</h1>} />
        <Route path={APPLICATION_ROUTES.cars} element={<h1>Cars</h1>} />
        <Route path={APPLICATION_ROUTES.economy} element={<h1>Economy</h1>} />
        <Route path={APPLICATION_ROUTES.science} element={<h1>Science</h1>} />
        <Route path={`${APPLICATION_ROUTES.articles}/:id`} element={<ArticleDetailsPage />} />
      </Route>

      <Route path={APPLICATION_ROUTES.registration} element={<RegistrationPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </>
  )
);
