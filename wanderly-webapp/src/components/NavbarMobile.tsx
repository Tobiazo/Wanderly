import { useEffect, useState } from 'react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { cn, pathUrl } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { selectCurrentUser, userLoggedOut } from '@/redux/features/auth/authSlice';
import { Earth, Menu } from 'lucide-react';

import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function NavbarMobile({ isBlack }: { isBlack?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const dispatch = useAppDispatch();
  const { user } = useSession();
  const links = [
    { name: 'Profile', url: '/profile' },
    { name: 'Login', url: '/login' },
    { name: 'Globus', url: '/globe' },
  ];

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
        'py-4 transition-colors duration-200 ease-in-out block md:hidden',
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
        <Sheet>
          <SheetTrigger asChild className="">
            <Button variant="ghost" className=" h-full mr-4 pt-5 ">
              <Menu color="white" size={35} />
            </Button>
          </SheetTrigger>
          <SheetContent className="font-outfit">
            <SheetHeader>
              <SheetTitle className="text-2xl"> Navigate To </SheetTitle>
            </SheetHeader>
            <SheetClose className="w-full">
            <ul className="mt-8">
              {links
                .filter((link) => {
                  if (user) return link.name !== 'Login';
                  return link.name !== 'Profile' && link.name !== 'Logout';
                })
                .map((link) => (
                  <li key={link.url} className="h-[60px] p-2 border-b first:border-t flex items-center text-xl text-left">
                    <Link to={pathUrl(link.url)} className="w-full">
                      {link.name}
                    </Link>
                  </li>
                ))}
              {user ? (
                <Button
                  variant="ghost"
                  className="p-2 text-xl h-[60px]"
                  onClick={async () => {
                    dispatch(userLoggedOut());
                  }}
                >
                  Logout
                </Button>
              ) : null}
            </ul>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
