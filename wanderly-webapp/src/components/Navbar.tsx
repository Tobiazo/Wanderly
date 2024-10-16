import { useEffect, useState } from 'react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { cn, pathUrl } from '@/lib/utils';
import { useAppSelector } from '@/redux/hooks';
import { selectUser } from '@/redux/features/user/userSlice';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from './ui/dropdown-menu';
import { logout } from '@/dataAccess/logout';

const Navbar = ({ isBlack }: { isBlack?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user } = useAppSelector(selectUser);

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
        'py-4 transition-colors duration-200 ease-in-out',
        isScrolled && 'bg-black/80 dark:bg-white/80',
        isBlack && 'bg-black dark:bg-white',
      )}
    >
      <div className="flex w-full justify-between container mx-auto">
        <Link to={pathUrl('/')} className="text-white text-3xl font-outfit p-4">
          Wanderly
        </Link>
        <div className="flex items-center">
          <Button asChild className="font-outfit text-2xl text-white mr-4 p-4" variant="link">
            <Link to={pathUrl('/globe')}>Globus</Link>
          </Button>
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Avatar>
                  <AvatarFallback>{user.username.match(/\b\w/g)?.slice(0, 2)}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <Button
                  onClick={async () => {
                    const result = await logout();
                    console.log(result);
                  }}
                >
                  Log out
                </Button>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild className="font-outfit text-2xl text-white p-4" variant="link">
              <Link to={pathUrl('/login')}>Login</Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
