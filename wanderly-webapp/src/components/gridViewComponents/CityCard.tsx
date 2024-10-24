import { useNavigate } from 'react-router-dom';
import '../../index.css';
import { Button } from '../ui/button';


interface CityCardProps {
  cityName: string;
  countryName: string;
  cityImage?: string;
}

const CityCard = ({ cityName, countryName, cityImage }: CityCardProps) => {
  const navigate = useNavigate();
  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(`/project2/${cityName}`);
  };

  return (
    <div
    className={'relative w-7/8 h-72 p-3 m-1 rounded-xl font-outfit text-white'}
    style={{
      backgroundImage: `url('${cityImage ?? '/pexels-pixabay-208745.jpg'}')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}
  >
    <div className="absolute inset-0 bg-black opacity-15 rounded-xl"></div>
  
    <div className="h-4/5 m-1 relative z-20">
      <h2 className="text-3xl leading-3">{cityName}</h2>
      <h3 className="text-lg ml-4">{countryName}</h3>
    </div>
    
    <Button className="relative z-20 bg-white/80 text-black hover:bg-white/100" onClick={handleButtonClick}>
      Explore
    </Button>
  </div>
  

  );
};

export { CityCard };
