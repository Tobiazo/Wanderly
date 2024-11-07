import NavbarMobile from './NavbarMobile';
import NavbarDesktop from './NavbarDesktop';
import { Earth } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSession } from '@/lib/hooks/useSession';
import { cn, pathUrl } from '@/lib/utils';
import { Link, useLocation } from 'react-router-dom';
import { ModeToggle } from './modeToggle';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useSession();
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
        'z-40 py-2 md:py-4 transition-colors duration-200 ease-in-out text-white',
        isScrolled && 'bg-black',
        pathname === '/project2/profile' && 'bg-black',
      )}
    >
      <div className="flex w-full justify-between container mx-auto">
        <div className="flex flex-row items-center">
          <Link to={pathUrl('/')} className="flex items-center text-2xl md:text-3xl p-4">
            <Earth className="mr-2" />
            Wanderly
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <NavbarDesktop user={user} />
          <ModeToggle />
          <NavbarMobile user={user} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
