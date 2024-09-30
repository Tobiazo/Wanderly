import '../../index.css'
import { Button } from '../ui/button';

const CountryListItem = ({countryName}: {countryName: string}) => {


    const handleButtonClick = () => {
        // Insert logic here
        
    }


    return (
        <div className="h-72 w-full m-1 mb-3 bg-gray-200 rounded-2xl overflow-hidden flex flex-row">
            <div className="top-0 left-0 w-1/4 h-full bg-[url('../../../public/pexels-pixabay-208745.jpg')] bg-cover rounded-xl rounded-tr-none rounded-br-none"> 
                <p className=" p-3 font-outfit text-3xl"> {countryName} </p>
            </div>
            <div className="w-3/4 p-3">
                <h1 className='text-3xl m-1'> Lorem Ipsum </h1>
                <p className="text-black m-1"> 
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                    Donec venenatis nibh eu sem consectetur, vel pretium metus tempor. 
                    Nam vel nunc sed nunc pellentesque semper. 
                    Mauris magna libero, cursus vitae interdum a, laoreet sed sem. 
                    Duis fringilla est velit, a mattis justo luctus sit amet. 
                    Nulla consectetur felis eu mi consequat venenatis. 
                    Vivamus pharetra lectus ac elit mattis, at dignissim ipsum mollis. 
                    Nullam metus turpis, ultricies non erat a, rhoncus volutpat urna. 
                    Donec vitae lectus turpis. Pellentesque et suscipit urna. 
                </p>
                <div className="flex flex-row-reverse m-auto">
                    <Button className="w-1/5" onClick={handleButtonClick}> Explore </Button>
                </div> 
            </div> 
        </div>
    );
}; 
export {CountryListItem};