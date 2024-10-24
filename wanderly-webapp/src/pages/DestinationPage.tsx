import { useNavigate, useParams } from 'react-router-dom';
import { getCities } from '@/dataAccess/getCities.ts';
import { useState } from 'react';
import { City } from '@/types/city.ts';
import { Button } from '@/components/ui/button.tsx';
import { Heart, ArrowLeft, Pin, Flag } from 'lucide-react';
import Footer from '@/components/Footer';

const DestinationPage = () => {
  const { cityName } = useParams();
  const [city, setCity] = useState<City | null>(null);

  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(`/project2/`);
  };

  const handleFavoriteButton = () => {
    //todo
  };

  const handleVisiedButton = () => {
    //todo
  };

  getCities(`{
          cities (name:"${cityName}"){
            name
            latitude
            longitude
            inhabitants
            description
            image
            country{name}
            continent{name}}
        }`).then((fetchedcities) => {
    console.log(fetchedcities);
    setCity(fetchedcities[0]);
  });

  return (
    <>
      <article className=" min-h-screen relative bg-accent1 ">
        <div className=" z-30 relative">
          <Button
            className="m-5 shadow-md relative z-30 bg-white/90 font-outfit cursor-pointer hover:bg-accent2"
            variant="ghost"
            onClick={handleButtonClick}
          >
            <ArrowLeft className="mr-2" />
            Back to homepage
          </Button>
          <p className="text-center pt-10 font-outfit text-6xl text-white">{cityName}</p>
        </div>

        <img src={city?.image} alt={cityName} className="absolute top-0 left-0 z-20 w-full h-[300px] object-cover" />
        <div className=" mt-[150px] mx-5 flex flex-row-reverse max-w-screen-md mx-auto ">
          <Button
            className="m-2 shadow-md relative z-30  bg-white/80 font-outfit cursor-pointer hover:bg-accent2"
            variant="ghost"
            onClick={handleFavoriteButton}
          >
            <Heart className="mr-2" />
            Want to visit
          </Button>
          <Button
            className="m-2 shadow-md relative z-30 bg-white/80  font-outfit cursor-pointer hover:bg-accent2"
            variant="ghost"
            onClick={handleVisiedButton}
          >
            <Flag className="mr-2" />
            Visited
          </Button>
        </div>
        <div className="max-w-screen-md mx-auto text-white">
          <section className="flex flex-col space-y-5">
            <p className="font-outfit font-bold text-3xl ">{cityName}</p>
            <p className="text-xl font-outfit font-bold ">Facts:</p>
            <div className="flex flex-row">
              <Pin className="mr-2 " />
              <p className="text-lg font-outfit ">Latitude: {city?.latitude}</p>
            </div>
            <div className="flex flex-row">
              <Pin className="mr-2 " />
              <p className="text-lg font-outfit">Longitude: {city?.longitude}</p>
            </div>

            <p className="text-xl font-outfit font-bold ">About {cityName}:</p>
            <p className="text-lg font-outfit ">{city?.description}</p>
          </section>
        </div>
      </article>

      <Footer className="bg-slate-200 text-black"></Footer>
    </>
  );
};

export default DestinationPage;
