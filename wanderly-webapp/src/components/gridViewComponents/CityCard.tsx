import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { City } from '@/types/city';

interface CityCardProps {
  city: City;
}

const CityCard = ({ city }: CityCardProps) => {
  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(`/project2/${city.name}`);
  };

  return (
    <div
      className={'relative w-7/8 h-64 p-3 m-1 rounded-xl font-outfit text-white'}
      style={{
        backgroundImage: `url('${city.image ?? '/pexels-pixabay-208745.jpg'}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      data-cy={city.name}
    >
      <div className="absolute inset-0 bg-black opacity-15 rounded-xl"></div>

      <div className="h-4/5 m-1 relative z-20">
        <h2 className="text-3xl leading-3">{city.name}</h2>
        <h3 className="text-lg ml-4">{city.country.name}</h3>
      </div>

      <Button
        className="relative z-20 bg-white/90 text-black hover:bg-white/100"
        onClick={handleButtonClick}
        data-cy={`${city.name}-button`}
      >
        Explore
      </Button>
    </div>
  );
};

export { CityCard };
