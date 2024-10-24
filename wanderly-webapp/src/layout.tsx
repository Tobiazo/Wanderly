import { Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';

const Layout = () => {
  return (
    <div className="min-h-screen font-sans antialiased">
      <header className="fixed z-30 w-full">
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
      <footer>{/* Footer should be added here */}</footer>
    </div>
  );
};

export default Layout;
