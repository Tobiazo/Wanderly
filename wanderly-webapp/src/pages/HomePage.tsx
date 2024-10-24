import icelandImage from '../assets/iceland.jpg';
import { Button } from '../components/ui/button';
import Typewriter from 'typewriter-effect';
import { CityGrid } from '../components/gridViewComponents/CityGrid';
import { FaArrowRight } from 'react-icons/fa6';
import useScrollSnap from 'react-use-scroll-snap';
import { useRef } from 'react';
function App() {
  const containerRef = useRef(null);
  const { goto } = useScrollSnap({ ref: containerRef, duration: 100 });
  return (
    <div className="flex flex-col min-h-screen w-full" ref={containerRef}>
      <section className="relative h-screen flex flex-col items-start justify-end pl-10 w-full">
        <img alt="Iceland" src={icelandImage} className="absolute top-0 left-0 w-full h-full object-cover z-[-1]" />
        <div className="relative bottom-[21rem] text-6xl text-left text-slate-50 ml-28 font-outfit z-10">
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

        <div className="relative z-20 bottom-80 ml-28">
          <Button
            asChild
            variant="ghost"
            className="bg-white/90  text-3xl px-12 py-8 text-black font-outfit cursor-pointer"
            onClick={() => goto(1)}

          >
            <div>
              <span className="font-bold">Explore </span>
              <FaArrowRight className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Button>
        </div>
      </section>

      <section className="flex-grow flex justify-center items-start p-4 container mx-auto pt-28">
        <CityGrid />
      </section>
    </div>
  );
}

export default App;
