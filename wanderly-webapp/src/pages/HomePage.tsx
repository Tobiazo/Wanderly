import { CityGrid } from '../components/gridViewComponents/CityGrid';
import { FaArrowRight } from 'react-icons/fa6';
import CrossfadeImage from 'react-crossfade-image';
import { Button } from '../components/ui/button';
import Typewriter from 'typewriter-effect';
import { useEffect, useState } from 'react';
import { Element, Link as ScrollLink } from 'react-scroll';

function App() {
  const imageArray = ['/project2/iceland.jpg', '/project2/norway.jpg', '/project2/india.jpg'];
  const textArray = ['Iceland', 'Norway', 'India'];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const cycleImages = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % imageArray.length);
    }, 5200);

    return () => clearInterval(cycleImages);
  }, [imageArray.length]);
  return (
    <div className="flex flex-col w-full">
      <section className="relative w-full h-screen">
        {/* Crossfade Image Component with Tailwind applied */}
        <CrossfadeImage
          src={imageArray[bgIndex]}
          duration={200}
          timingFunction="ease-in-out"
          alt={textArray[bgIndex]}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          containerClass="absolute top-0 left-0 w-full h-full z-[-1]"
        />

        {/* Positioned text (absolute to avoid shifting content) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl text-white font-outfit z-10 md:top-auto md:bottom-72 md:left-24 md:translate-x-0 md:translate-y-0">
          <div className="flex flex-col md:flex-row items-center">
            <p className="mr-2">Discover</p>
            <Typewriter
              options={{
                strings: [textArray[bgIndex]],
                autoStart: true,
                loop: false,
                delay: 75,
              }}
            />
          </div>
        </div>

        {/* Positioned button */}
        <div className="absolute top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 md:top-auto md:bottom-48 md:left-24 md:translate-x-0 md:translate-y-0">
          <Button
            asChild
            variant="ghost"
            className="bg-white/90  text-3xl px-12 py-8 text-black font-outfit cursor-pointer"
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
              <div className="flex items-center space-x-2">
                <span>Explore</span>
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </ScrollLink>
          </Button>
        </div>
      </section>
      <section className="flex-grow flex justify-center items-start p-4 container mx-auto pt-28">
        <Element name="city-grid" className="w-full flex flex-grow items-start">
          <CityGrid />
        </Element>
      </section>
    </div>
  );
}

export default App;
