import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { City } from '@/types/city';
import goldenGateImage from '@/assets/golden-gate-bridge.jpg';
import CityCardSkeleton from './skeleton/cityCardSkeleton';

interface CityCardProps {
  city: City;
}

const CityCard = ({ city }: CityCardProps) => {
  const navigate = useNavigate();
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const handleButtonClick = () => {
    navigate(`/project2/${city.name}`);
  };

  return (
    <section className="relative w-7/8 h-64 p-3 m-1 rounded-xl text-white overflow-hidden" data-cy={city.name}>
      {/* Skeleton Loader */}
      {!isImageLoaded && <CityCardSkeleton />}

      {/* Image */}
      <img
        src={city.image ?? goldenGateImage}
        alt={`${city.name}`}
        onLoad={() => setIsImageLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover rounded-xl transition-opacity duration-500 ${
          isImageLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          filter: 'brightness(70%)',
        }}
      />

      {/* Content */}
      <section className="relative z-10 h-full flex flex-col justify-between">
        <div className="h-4/5">
          <h2 className="text-3xl leading-3">{city.name}</h2>
          <h3 className="text-lg ml-4">{city.country.name}</h3>
        </div>
        <Button
          className="relative bg-white text-black dark:bg-black dark:text-white hover:bg-slate-200 hover:dark:bg-slate-800 w-1/4"
          onClick={handleButtonClick}
          data-cy={`${city.name}-button`}
        >
          Explore
        </Button>
      </section>
    </section>
  );
};

export { CityCard };
