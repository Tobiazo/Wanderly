import NavbarMobile from './NavbarMobile';
import NavbarDesktop from './NavbarDesktop';

const Navbar = ({ isBlack }: { isBlack?: boolean }) => {
  return (
    <>
      <NavbarDesktop isBlack={isBlack} />
      <NavbarMobile isBlack={isBlack} />
    </>
  );
};

export default Navbar;
