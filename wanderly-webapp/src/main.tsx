import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import HomePage from '@/pages/HomePage.tsx';
import './index.css';
import Layout from './layout.tsx';
import GlobePage from './pages/globe/index.tsx';
import NoMatch from './no-match.tsx';
import DestinationPage from './pages/DestinationPage.tsx';
import LoginPage from './pages/login/index.tsx';
import SignupPage from './pages/signup/index.tsx';
import DestinationPage from './pages/DestinationPage.tsx';

const router = createBrowserRouter([
  {
    path: '/project2/*',
    element: <Layout />,
    children: [
      { path: '*', element: <NoMatch /> },
      { index: true, element: <HomePage /> },
      { path: 'globe', element: <GlobePage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'globe', element: <GlobePage /> },
      //fikse sånn at det kommer opp navnet på destinasjonen og ikke destination
      {path: ':cityName', element: <DestinationPage/>}
    ],
  },
  {path: '/project2/:cityName', element: <DestinationPage/>},
  { path: '/project2/globe', element: <GlobePage /> },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
