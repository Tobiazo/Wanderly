import { pathUrl } from '@/lib/utils';
import icelandImage from '../assets/iceland.jpg';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import { CountryGrid } from '../components/gridViewComponents/CityGrid';

function App() {
  return (
    <>
      <section>
        <img alt="Iceland" src={icelandImage} className="absolute top-0 left-0 w-screen h-screen object-cover" />
        <div className="absolute bottom-60 text-3xl">
          <p className="flex gap-2 text-slate-400">
            Explore
            <span className="font-bold">
              <Typewriter
                options={{
                  strings: ['Iceland', 'Norway', 'India'],
                  autoStart: true,
                  loop: true,
                }}
              />
            </span>
          </p>
        </div>
        <Button
          asChild
          variant="secondary"
          className="bg-gray-400 hover:bg-gray-200 text-xl px-10 absolute bottom-40 flex gap-2 text-black"
        >
          <Link to={pathUrl('/')}>Explore</Link>
        </Button>
      </section>
      <CountryGrid />
    </>
  );
}

export default App;
