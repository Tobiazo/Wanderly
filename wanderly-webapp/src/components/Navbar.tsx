import { Button } from '../components/ui/button';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="absolute top-0 left-0 z-10 w-full flex items-center justify-between pt-2 ">
      <Link to="/" className="font-sans text-lg p-4 hover:font-medium">
        Wanderly
      </Link>
      <div className="flex items-center">
        <Button
          className="font-sans text-lg text-slate-800 mr-4 p-4"
          onClick={() => navigate('/globe')}
          variant="ghost"
        >
          Globus
        </Button>
        <Button className="font-sans text-lg text-slate-800 p-4" onClick={() => navigate('/login')} variant="ghost">
          Username
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
