import icelandImage from '../assets/iceland.jpg';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';

const Frontpage = () => {
  const navigate = useNavigate();
  return (
    <div className="h-screen w-screen relative">
      <img alt="Iceland" src={icelandImage} className="w-screen h-screen object-cover" />
      <Button
        onClick={() => navigate('/homePage')}
        variant="secondary"
        className="bg-gray-400 hover:bg-gray-200 text-xl px-10 absolute bottom-40 left-20  text-black  "
      >
        Explore
      </Button>
    </div>
  );
};

export default Frontpage;
