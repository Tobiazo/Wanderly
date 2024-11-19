import NavbarMobile from './navbarMobile';
import NavbarDesktop from './navbarDesktop';
import { Earth } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn, pathUrl } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { ModeToggle } from '@/components/modeToggle';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const isMobile = useMediaQuery();
  const { pathname } = useLocation();

  const handleScroll = () => {
    const top = window.scrollY || document.documentElement.scrollTop;
    if (top > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={cn(
        'py-2 md:py-4 transition-colors duration-200 ease-in-out text-white px-2',
        isScrolled && 'bg-black',
        pathname === '/project2/profile' && 'bg-black',
      )}
    >
      <article className="flex w-full justify-between container mx-auto">
        <section className="flex flex-row items-center">
          <Link to={pathUrl('/')} className="flex items-center text-2xl md:text-3xl p-4">
            <Earth className="mr-2" />
            Wanderly
          </Link>
        </section>
        <section className="flex items-center gap-4">
          {isMobile ? <NavbarMobile /> : <NavbarDesktop />}
          <ModeToggle />
        </section>
      </article>
    </nav>
  );
};

export default Navbar;
