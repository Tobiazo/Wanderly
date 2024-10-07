import { pathUrl } from '@/lib/utils';
import icelandImage from '../assets/iceland.jpg';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import { CityGrid } from '../components/gridViewComponents/CityGrid';
import { FaArrowRight } from 'react-icons/fa6';

function App() {
  return (
    <div className="flex flex-col min-h-screen min-w-full m-0">
      <section className="relative h-screen flex flex-col items-start justify-end pl-10">
        <img alt="Iceland" src={icelandImage} className="absolute top-0 left-0 w-full h-full object-cover" />

        <div className="absolute bottom-80 text-6xl text-left text-slate-50 ml-32 font-outfit">
          <div className="flex flex-row items-center">
            <p className="mr-2">Discover</p>
            <Typewriter
              options={{
                strings: ['Iceland', 'Norway', 'India'],
                autoStart: true,
                loop: true,
              }}
            />
          </div>
        </div>

        <Button
          asChild
          variant="secondary"
          className="bg-sky-700 text-3xl px-12 absolute bottom-60 ml-32 py-8 text-white font-outfit"
        >
          <Link to={pathUrl('/')} className="group inline-flex items-center">
            <span className="font-bold">Explore</span>
            <FaArrowRight className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Button>
      </section>

      <section className="flex-grow flex justify-center items-start p-4">
        <CityGrid />
      </section>
    </div>
  );
}

export default App;
