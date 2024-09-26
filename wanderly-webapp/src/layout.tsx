const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <header>{/* Navbar should be added here */}</header>
      <main className="container mx-auto min-h-screen bg-background font-sans antialiased">{children}</main>
      <footer>{/* Footer should be added here */}</footer>
    </>
  );
};

export default Layout;
