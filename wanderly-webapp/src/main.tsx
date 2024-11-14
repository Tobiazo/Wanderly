import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import HomePage from '@/pages/HomePage.tsx';
import './index.css';
import Layout from './layout.tsx';
import GlobePage from './pages/globe/index.tsx';
import { store } from './redux/store/index.ts';
import DestinationPage from './pages/DestinationPage.tsx';
import LoginPage from './pages/login/index.tsx';
import SignupPage from './pages/signup/index.tsx';
import Profile from './pages/profile/index.tsx';
import NotFound from './pages/error/404/index.tsx';
import ErrorBoundary from './pages/error/errorBoundary.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/project2" replace />,
  },
  {
    path: '/project2/*',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'globe', element: <GlobePage /> },
      { path: 'profile', element: <Profile /> },
      { path: ':cityName', element: <DestinationPage /> },
      { path: 'globe', element: <GlobePage /> },
      { path: '*', element: <NotFound /> },
    ],
    errorElement: <NotFound />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ErrorBoundary>
  </StrictMode>,
);
