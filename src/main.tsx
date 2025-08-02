import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { SkeletonTheme } from 'react-loading-skeleton';
import { store } from './store/store';
import { App } from './App';
import './index.scss';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Missing root element with ID "root"');
}

ReactDOM.createRoot(container!).render(
  <React.StrictMode>
    <SkeletonTheme baseColor="#d9d9d9">
      <Provider store={store}>
        <App />
      </Provider>
    </SkeletonTheme>
  </React.StrictMode>
);
