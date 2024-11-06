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
      <section className="w-full h-screen">
        <div className="hidden dark:block bg-black/40 absolute inset-0 w-full h-full -z-10" />
        <CrossfadeImage
          src={imageArray[bgIndex]}
          duration={200}
          timingFunction="ease-in-out"
          alt={textArray[bgIndex]}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          containerClass="absolute inset-0 w-full h-full -z-20"
        />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl z-10 md:top-auto md:bottom-72 md:left-24 md:translate-x-0 md:translate-y-0">
          <div className="flex flex-col md:flex-row items-center text-white">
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

        <div className="absolute top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 md:top-auto md:bottom-48 md:left-24 md:translate-x-0 md:translate-y-0">
          <Button
            asChild
            variant="ghost"
            className="bg-white/90 dark:bg-black/80  text-3xl px-12 py-8 text-black dark:text-white cursor-pointer"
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
      <section className="flex-grow flex justify-center items-start p-4 container mx-auto py-20">
        <Element name="city-grid" className="w-full flex flex-grow items-start">
          <CityGrid />
        </Element>
      </section>
    </div>
  );
}

export default App;
