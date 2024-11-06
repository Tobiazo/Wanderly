import NavbarMobile from './NavbarMobile';
import NavbarDesktop from './NavbarDesktop';
import { Earth } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSession } from '@/lib/hooks/useSession';
import { cn, pathUrl } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { ModeToggle } from './modeToggle';

const Navbar = ({ isBlack, transparent }: { isBlack?: boolean; transparent?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useSession();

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
        'py-4 transition-colors duration-200 ease-in-out text-white',
        isScrolled && 'bg-black',
        transparent && !isBlack && 'bg-transparent',
        isBlack && !transparent && 'bg-black dark:bg-white',
      )}
    >
      <div className="flex w-full justify-between container mx-auto">
        <div className="flex flex-row items-center">
          <Link to={pathUrl('/')} className="flex items-center text-3xl font-outfit p-4">
            <Earth className="text-white mr-2" />
            Wanderly
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <NavbarDesktop user={user} />
          <NavbarMobile user={user} />
          <ModeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
