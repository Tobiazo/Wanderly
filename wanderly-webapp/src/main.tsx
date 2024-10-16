import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import HomePage from '@/pages/HomePage.tsx';
import './index.css';
import Layout from './layout.tsx';
import GlobePage from './pages/globe/index.tsx';
import NoMatch from './no-match.tsx';
import { store } from './redux/store/index.ts';

const router = createBrowserRouter([
  {
    path: '/project2/*',
    element: <Layout />,
    children: [
      { path: '*', element: <NoMatch /> },
      { index: true, element: <HomePage /> },
      { path: 'globe', element: <GlobePage /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
