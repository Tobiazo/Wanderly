import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { City } from '@/types/city';
import { pathUrl } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card';

const CityListItem = ({ city }: { city: City }) => {
  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(pathUrl(`/${city.name}`));
  };

  return (
    <Card className="flex flex-col md:flex-row dark:bg-gray-950">
      <img
        className="md:h-64 md:w-80 md:min-w-80 rounded-t md:rounded-none md:rounded-l object-cover border"
        src={city.image ?? '/project2/goldenGateBridge.jpg'}
        alt={`View of ${city.name}`}
      />
      <div>
        <CardHeader className="text-xl font-semibold">{city.name}</CardHeader>
        <CardContent className="text-ellipsis">{city.description}</CardContent>
        <CardFooter>
          <Button onClick={handleButtonClick}>Explore</Button>
        </CardFooter>
      </div>
    </Card>
  );
};
export { CityListItem };
