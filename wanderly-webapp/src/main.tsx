import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Navigate, RouterProvider, createBrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import HomePage from '@/pages/HomePage.tsx';
import './index.css';
import Layout from './layout.tsx';
import GlobePage from './pages/globe/index.tsx';
import NoMatch from './no-match.tsx';
import { store } from './redux/store/index.ts';
import DestinationPage from './pages/DestinationPage.tsx';
import LoginPage from './pages/login/index.tsx';
import SignupPage from './pages/signup/index.tsx';
import Profile from './pages/profile/index.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/project2" replace />, // Redirect from root to /project2
  },
  {
    path: '/project2/*',
    element: <Layout />,
    children: [
      { path: '*', element: <NoMatch /> },
      { index: true, element: <HomePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'globe', element: <GlobePage /> },
    ],
  },
  { path: '/project2/globe', element: <GlobePage /> },
  { path: '/project2/profile', element: <Profile /> },

  { path: '/project2/:cityName', element: <DestinationPage /> },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
