import { Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/themeProvider';

const Layout = () => {
  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div className="min-h-screen antialiased font-outfit">
        <header className="fixed z-40 w-full">
          <Navbar />
        </header>
        <div className="relative">
          <main className="container mx-auto">
            <Outlet />
          </main>
        </div>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Layout;
