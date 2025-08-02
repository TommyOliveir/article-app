import { render as renderRtl } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '../store/store';

export const render = (children) => renderRtl(children);

export const renderWithReduxAndRouter = (children) =>
  render(
    <MemoryRouter>
      <Provider store={store}>{children}</Provider>
    </MemoryRouter>
  );

export const renderWithRedux = (children) => render(<Provider store={store}>{children}</Provider>);
