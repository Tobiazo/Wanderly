import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { pathUrl } from '@/lib/utils';
import { useAppDispatch } from '@/redux/hooks';
import { userLoggedOut } from '@/redux/features/auth/authSlice';
import { Menu } from 'lucide-react';

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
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
        <Button variant="ghost" className="h-full mr-4 pt-5 block md:hidden">
          <Menu color="white" size={35} />
        </Button>
      </SheetTrigger>
      <SheetContent className="font-outfit">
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
    </Sheet>
  );
}
