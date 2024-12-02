import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { City } from '@/types/city';
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card';
import goldenGateImage from '@/assets/golden-gate-bridge.jpg';

const CityListItem = ({ city }: { city: City }) => {
  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(`/project2/${city.name}`);
  };

  return (
    <Card className="flex flex-col md:flex-row dark:bg-gray-950">
      <img
        className="md:h-64 md:w-80 md:min-w-80 rounded-t md:rounded-none md:rounded-l object-cover border"
        src={city.image ?? goldenGateImage}
        alt={`View of ${city.name}`}
      />
      <article className="flex flex-col justify-between w-full p-4">
        <CardHeader className="text-3xl p-4">
          {city.name}, {city.country.name}
        </CardHeader>
        <CardContent className="flex-grow text-ellipsis">{city.description}</CardContent>
        <CardFooter className="flex justify-end p-2">
          <Button className="z-10 w-40" onClick={handleButtonClick}>
            Explore
          </Button>
        </CardFooter>
      </article>
    </Card>
  );
};
export { CityListItem };
