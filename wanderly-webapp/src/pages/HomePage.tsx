import { CityGrid } from '../components/gridViewComponents/CityGrid';
import { FaArrowRight } from 'react-icons/fa6';
import { Button } from '../components/ui/button';
import Typewriter from 'typewriter-effect';
import { Suspense, useEffect, useState } from 'react';
import { Element, Link as ScrollLink } from 'react-scroll';
import icelandImage from '@/assets/iceland.jpg';
import norwayImage from '@/assets/norway.jpg';
import indiaImage from '@/assets/india.jpg';
import { cn } from '@/lib/utils';

function App() {
  const images = [icelandImage, norwayImage, indiaImage];
  const textArray = ['Iceland', 'Norway', 'India'];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5200);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="flex flex-col w-full">
      <section className="w-full h-screen">
        <div className="bg-transparent dark:bg-black/40 absolute inset-0 w-full h-full">
          {images.map((image, idx) => (
            <img
              src={image}
              alt={`A scenic view of ${textArray[bgIndex]}`}
              className={cn(
                'absolute inset-0 w-full h-screen object-cover transition-opacity duration-1000',
                idx === bgIndex ? 'opacity-100' : 'opacity-0',
              )}
            />
          ))}
        </div>

        <section className="container relative h-screen">
          <section className="absolute top-2/3 flex flex-col gap-8 w-full items-center md:items-start">
            <section className="flex flex-col md:flex-row items-center text-white text-6xl">
              <p className="mr-2">Discover</p>
              <Typewriter
                options={{
                  strings: [textArray[bgIndex]],
                  autoStart: true,
                  loop: false,
                  delay: 75,
                }}
              />
            </section>

            <Button
              asChild
              variant="ghost"
              className="bg-white/90 dark:bg-black/80 cursor-pointer text-3xl px-12 py-8 text-black dark:text-white w-fit"
            >
              <ScrollLink
                activeClass="active"
                href="city-grid"
                to="city-grid"
                spy={true}
                smooth={true}
                offset={-115}
                duration={500}
                className="group inline-flex items-center"
              >
                <section className="flex items-center space-x-2">
                  <span>Explore</span>
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </section>
              </ScrollLink>
            </Button>
          </div>
        </div>
      </section>
      <Suspense fallback={<>Loading</>}>
        <section className="flex-grow flex justify-center items-start p-4 container mx-auto py-20">
          <Element name="city-grid" className="w-full flex flex-grow items-start">
            <CityGrid />
          </Element>
        </section>
      </Suspense>
    </div>
  );
}

export default App;
