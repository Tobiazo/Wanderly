import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { City } from '@/types/city';
import goldenGateImage from '@/assets/goldenGateBridge.jpg';
interface CityCardProps {
  city: City;
}

const CityCard = ({ city }: CityCardProps) => {
  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(`/project2/${city.name}`);
  };

  return (
    <section
      className="relative w-7/8 h-64 p-3 m-1 rounded-xl text-white"
      style={{
        backgroundImage: `url('${city.image ?? goldenGateImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay',
        backgroundColor: 'rgba(0, 0, 0, 0.15)',
      }}
      data-cy={city.name}
    >
      <section className="h-4/5 m-1 relative">
        <h2 className="text-3xl leading-3">{city.name}</h2>
        <h3 className="text-lg ml-4">{city.country.name}</h3>
      </section>

      <Button
        className="relative bg-white text-black dark:bg-black dark:text-white hover:bg-slate-200 hover:dark:bg-slate-800"
        onClick={handleButtonClick}
        data-cy={`${city.name}-button`}
      >
        Explore
      </Button>
    </section>
  );
};

export { CityCard };
