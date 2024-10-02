import { pathUrl } from '@/lib/utils';
import icelandImage from '../assets/iceland.jpg';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';

function App() {
  return (
    <>
      <section>
        <img alt="Iceland" src={icelandImage} className="absolute top-0 left-0 w-screen h-screen object-cover" />
        <div className="absolute bottom-60 text-3xl">
          <p className="flex gap-2">
            Explore
            <span className="font-bold text-white">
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
          className="bg-gray-400 hover:bg-gray-200 text-xl px-10 absolute bottom-40 left-20  text-black"
        >
          <Link to={pathUrl('/')}>Explore</Link>
        </Button>
      </section>
    </>
  );
}

export default App;
