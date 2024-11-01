import '../../index.css';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { City } from '@/types/city';

interface CityListItemProps {
  city: City;
}

const CityListItem = ({ city }: CityListItemProps) => {
  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(`/project2/${city.name}`);
  };

  return (
    <div className="h-72 w-full m-1 mb-3 bg-gray-200 rounded-2xl overflow-hidden flex">
      <div
        className="top-0 left-0 w-1/4 h-full bg-cover rounded-xl rounded-tr-none rounded-br-none"
        style={{
          backgroundImage: `url('${city.image || '/project2/goldenGateBridge.jpg'}')`,
        }}
      ></div>
      <div className="w-3/4 p-3 flex flex-col">
        <h1 className="text-3xl m-1">
          {city.name}, {city.country.name}
        </h1>
        <p className="text-black m-1 flex-grow">{city.description}</p>
        <Button className="w-1/5 self-end m-2" onClick={handleButtonClick}>
          Explore
        </Button>
      </div>
    </div>
  );
};
export { CityListItem };
