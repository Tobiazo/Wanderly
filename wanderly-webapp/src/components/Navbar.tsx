import { useEffect, useState } from 'react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { cn, pathUrl } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { selectCurrentUser, userLoggedOut } from '@/redux/features/auth/authSlice';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Earth } from 'lucide-react';

const Navbar = ({ isBlack }: { isBlack?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);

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
        isScrolled && 'bg-black',
        isBlack && 'bg-black dark:bg-white',
      )}
    >
      <div className="flex w-full justify-between container mx-auto">
        <div className="flex flex-row items-center">
          <Link to={pathUrl('/')} className="flex items-center text-white text-3xl font-outfit p-4">
            <Earth className="text-white mr-2" />
            Wanderly
          </Link>
        </div>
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
                    dispatch(userLoggedOut());
                  }}
                >
                  Log out
                </Button>
              </DropdownMenuContent>
              <DropdownMenuContent>
                <Button
                >
                  <Link to={pathUrl('/profile')}>profile</Link>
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
