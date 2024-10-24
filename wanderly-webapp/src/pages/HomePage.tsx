import icelandImage from '../assets/iceland.jpg';
import { Button } from '../components/ui/button';
import Typewriter from 'typewriter-effect';
import { CityGrid } from '../components/gridViewComponents/CityGrid';
import { FaArrowRight } from 'react-icons/fa6';
import { Element, Link as ScrollLink } from 'react-scroll';
function App() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <section className="relative h-screen flex flex-col items-start justify-end pl-10 w-full">
        {/* Ensure the background image is properly styled */}
        <img
          alt="Iceland"
          src={icelandImage}
          className="absolute top-0 left-0 w-full h-full object-cover z-[-1]" // Fix position and layering
        />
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
            className="bg-sky-700 text-3xl px-12 py-8 text-white font-outfit cursor-pointer"
          >
            <ScrollLink
              activeClass="active"
              to="city-grid"
              spy={true}
              smooth={true}
              offset={-115}
              duration={500}
              className="group inline-flex items-center"
            >
              <span className="font-bold">Explore</span>
              <FaArrowRight className="ml-2 transform transition-transform duration-300 group-hover:translate-x-1" />
            </ScrollLink>
          </Button>
        </div>
      </section>

      <section className="flex-grow flex justify-center items-start p-4 container mx-auto">
        <Element name="city-grid" className="w-full flex flex-grow items-start">
          <CityGrid />
        </Element>
      </section>
    </div>
  );
}

export default App;
