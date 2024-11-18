import { CityGrid } from '../components/gridViewComponents/CityGrid';
import { FaArrowRight } from 'react-icons/fa6';
import CrossfadeImage from 'react-crossfade-image';
import { Button } from '../components/ui/button';
import Typewriter from 'typewriter-effect';
import { useEffect, useState } from 'react';
import { Element, Link as ScrollLink } from 'react-scroll';
import icelandImage from '@/assets/iceland.jpg';
import norwayImage from '@/assets/norway.jpg';
import indiaImage from '@/assets/india.jpg';

function App() {
  const imageArray = [icelandImage, norwayImage, indiaImage];
  const textArray = ['Iceland', 'Norway', 'India'];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const cycleImages = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % imageArray.length);
    }, 5200);

    return () => clearInterval(cycleImages);
  }, [imageArray.length]);
  return (
    <article className="flex flex-col w-full">
      <article className="w-full h-screen">
        <section className="bg-transparent dark:bg-black/40 absolute inset-0 w-full h-full">
          <CrossfadeImage
            src={imageArray[bgIndex]}
            duration={200}
            timingFunction="ease-in-out"
            alt={textArray[bgIndex]}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            containerClass="w-full h-screen -z-10"
          />
        </section>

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
          </section>
        </section>
      </article>
      <section className="flex-grow flex justify-center items-start p-4 container mx-auto py-20">
        <Element name="city-grid" className="w-full flex flex-grow items-start">
          <CityGrid />
        </Element>
      </section>
    </article>
  );
}

export default App;
