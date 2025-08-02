import { renderWithReduxAndRouter } from 'test';
import userEventLib from '@testing-library/user-event';
import { screen, waitFor } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import { useAppSelector, useAppDispatch } from 'store/hooks';
import { getAllArticles } from 'store/slices/articleSlice';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver/useIntersectionObserver';
import { ArticleList } from './ArticleList';
import * as articleSlice from '../../../store/slices/articleSlice';

jest.spyOn(articleSlice, 'getAllArticles');

const renderArticleList = ({ props } = { props: {} }) => {
  const userEvent = userEventLib.setup();
  const view = renderWithReduxAndRouter(<ArticleList {...props} />);
  return { view, userEvent };
};

jest.mock('store/hooks', () => ({
  useAppDispatch: jest.fn(() => jest.fn()),
  useAppSelector: jest.fn(),
}));

jest.mock('../hooks/useIntersectionObserver/useIntersectionObserver', () => ({
  useIntersectionObserver: jest.fn(),
}));

describe('ArticleList', () => {
  test('should render articles when available', async () => {
    useAppSelector.mockReturnValue([
      {
        title: 'Rock collection',
        tags: 'nature, rock,  calm',
        imageURL: 'https://cdn.pixabay.com/photo/2024/01/05/16/04/rocks-8489732_640.jpg',
        description:
          'Look for at least 10 rocks in different places, like a playground, park, beach, or along a lake or river. Avoid collecting from places like gravel pits or ...',
        userId: 1,
        dateCreated: '2024-02-21T11:52:40.150Z',
        views: 1190,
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
        views: 131,
        id: 2,
      },
    ]);
    renderArticleList();

    await waitFor(() => {
      const articles = screen.getAllByTestId('article-card');
      expect(articles.length).toBe(2);
    });
  });

  test('should fetches more articles when the invisible div is on screen', async () => {
    useAppDispatch.mockReturnValue(getAllArticles);

    renderArticleList();

    await act(async () => {
      useIntersectionObserver.mockReturnValueOnce({ isIntersecting: true });
    });

    expect(getAllArticles).toHaveBeenCalledTimes(1);
  });
});
