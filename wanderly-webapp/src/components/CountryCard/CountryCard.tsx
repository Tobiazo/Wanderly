import '../../index.css';
import { Button } from '../ui/button';

interface CountryCardProps {
    cityName: string;
    countryName: string;
  }

const CountryCard = ( {cityName, countryName}: CountryCardProps) => {
  const handleButtonClick = () => {
    // Insert logic here
  };

  return (
    <div className="w-7/8 h-72 p-3 m-1 rounded-xl font-outfit bg-[url('../../../public/pexels-pixabay-208745.jpg')] bg-cover">
      {/* <ImageBackground  */}
      {/* source={{uri: 'https://source.unsplash.com/300x200/?country'}}> */}
      <div className="h-4/5 m-1">
        <h2 className='text-3xl leading-3'>{cityName}</h2>
        <h3 className='text-lg ml-4'> {countryName}</h3>
      </div>
      <Button className="rounded-3xl bg-white/80 text-black hover:bg-white/100" onClick={handleButtonClick}>
        Explore
      </Button>
      {/* </ImageBackground> */}
    </div>
  );
};
export { CountryCard };
