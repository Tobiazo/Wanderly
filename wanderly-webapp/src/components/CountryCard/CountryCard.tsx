import '../../index.css'
import { Button } from '../ui/button';

const CountryCard = ({countryName}: {countryName: string}) => {


    const handleButtonClick = () => {
        // Insert logic here
        
    }


    return (
        <div className="w-7/8 h-72 p-3 m-1 rounded-xl font-outfit bg-[url('../../../public/pexels-pixabay-208745.jpg')] bg-cover">
            {/* <ImageBackground  */}
            {/* source={{uri: 'https://source.unsplash.com/300x200/?country'}}> */}
                <div className='h-5/6 text-3xl font-b'>
                    <h2>{countryName}</h2>
                </div>
                <div>
                    <Button className='rounded-3xl bg-white/80 text-black hover:bg-white/100' onClick={handleButtonClick}> Explore </Button>
                </div>
            {/* </ImageBackground> */}
        </div>
    );
}; 
export {CountryCard};