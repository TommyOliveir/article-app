import { ToastContainer } from 'react-toastify';
import { RouterProvider } from 'react-router-dom';
import 'react-toastify/dist/ReactToastify.css';
import { router } from './config/route';
import 'react-loading-skeleton/dist/skeleton.css';
import 'rc-rate/assets/index.css';
import './App.scss';

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  );
}
