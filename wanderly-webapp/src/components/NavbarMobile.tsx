import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { pathUrl } from '@/lib/utils';
import { useAppDispatch } from '@/redux/hooks';
import { userLoggedOut } from '@/redux/features/auth/authSlice';
import { Menu } from 'lucide-react';

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { User } from '@/types/user';
import { useState } from 'react';

const links = [
  { name: 'Home', url: '/' },
  { name: 'Profile', url: '/profile' },
  { name: 'Login', url: '/login' },
  { name: 'Globus', url: '/globe' },
];

export default function NavbarMobile({ user }: { user: User | null }) {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="block md:hidden">
          <Menu color="white" size={35} />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="text-2xl">Navigate To</SheetTitle>
        </SheetHeader>
        <ul className="mt-8">
          {links
            .filter((link) => {
              if (user) return link.name !== 'Login';
              return link.name !== 'Profile' && link.name !== 'Logout';
            })
            .map((link) => (
              <li key={link.url} className="h-[60px] p-2 border-b first:border-t flex items-center text-xl text-left">
                <Link to={pathUrl(link.url)} onClick={() => setOpen(false)} className="w-full">
                  {link.name}
                </Link>
              </li>
            ))}
          {user ? (
            <Button
              variant="ghost"
              className="p-2 text-xl h-[60px]"
              onClick={async () => {
                await dispatch(userLoggedOut());
                setOpen(false);
              }}
            >
              Logout
            </Button>
          ) : null}
        </ul>
      </SheetContent>
      <SheetDescription className="sr-only">Links to the different parts of this website.</SheetDescription>
    </Sheet>
  );
}
