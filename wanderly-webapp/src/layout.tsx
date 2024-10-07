import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';

const Layout = () => {
  return (
    <body className="min-h-screen font-sans antialiased">
      <header className="fixed z-30 w-full">
        <Navbar />
      </header>
      <main className="container mx-auto">
        <Outlet />
      </main>
      <footer>{/* Footer should be added here */}</footer>
    </body>
  );
};

export default Layout;
