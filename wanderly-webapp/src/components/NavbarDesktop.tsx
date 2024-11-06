import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { pathUrl } from '@/lib/utils';
import { useAppDispatch } from '@/redux/hooks';
import { userLoggedOut } from '@/redux/features/auth/authSlice';
import { User } from '@/types/user';

export default function NavbarDesktop({ user }: { user: User | null }) {
  const dispatch = useAppDispatch();

  return (
    <div className="items-center hidden md:flex gap-4">
      <Button asChild className="text-2xl text-white p-4" variant="link">
        <Link to={pathUrl('/')}>Home</Link>
      </Button>
      <Button asChild className="text-2xl text-white p-4" variant="link">
        <Link to={pathUrl('/globe')}>Globus</Link>
      </Button>
      {user ? (
        <div>
          <Button asChild className="text-2xl text-white p-4" variant="link">
            <Link to={pathUrl('/profile')}>Profile</Link>
          </Button>

          <Button
            asChild
            className="text-2xl text-white p-4"
            variant="link"
            onClick={async () => {
              dispatch(userLoggedOut());
            }}
          >
            <Link to={pathUrl('/')}>Logout</Link>
          </Button>
        </div>
      ) : (
        <Button asChild className="text-2xl text-white p-4" variant="link">
          <Link to={pathUrl('/login')}>Login</Link>
        </Button>
      )}
    </div>
  );
}
