import { Outlet } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/themeProvider';

const Layout = () => {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <main className="min-h-screen antialiased font-outfit">
        <header className="fixed z-40 w-full">
          <Navbar />
        </header>
        <article className="relative">
          <section className="container mx-auto">
            <Outlet />
          </section>
        </article>
        <Footer />
      </main>
    </ThemeProvider>
  );
};

export default Layout;
