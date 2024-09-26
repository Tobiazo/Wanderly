import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <>
      <header>{/* Navbar should be added here */}</header>
      <main className="container mx-auto min-h-screen bg-background font-sans antialiased">
        <Outlet />
      </main>
      <footer>{/* Footer should be added here */}</footer>
    </>
  );
};

export default Layout;
