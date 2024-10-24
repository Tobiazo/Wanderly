import { useEffect, useState, useRef } from 'react';
import CrossfadeImage from 'react-crossfade-image';
import icelandImage from '../assets/iceland.jpg';
import norwayImage from '@/../public/norway.jpg';
import indiaImage from '@/../public/india.jpg';
import { Button } from '../components/ui/button';
import Typewriter from 'typewriter-effect';
import { CityGrid } from '../components/gridViewComponents/CityGrid';
import { FaArrowRight } from 'react-icons/fa6';
import useScrollSnap from 'react-use-scroll-snap';

function App() {
  const containerRef = useRef(null);
  const { goto } = useScrollSnap({ ref: containerRef, duration: 100 });

  const imageArray = [icelandImage, norwayImage, indiaImage];
  const textArray = ['Iceland', 'Norway', 'India'];

  const [bgIndex, setBgIndex] = useState(0); // Track the current image index

  useEffect(() => {
    const cycleImages = setInterval(() => {
      setBgIndex((prevIndex) => (prevIndex + 1) % imageArray.length); // Cycle through images every 5 seconds
    }, 5200); // 5 seconds display + 200ms transition

    return () => clearInterval(cycleImages); // Clear the interval on cleanup
  }, [imageArray.length]);

  return (
    <div className="flex flex-col w-full" ref={containerRef}>
      <section className="relative w-full h-screen">
        {/* Crossfade Image Component with Tailwind applied */}
        <CrossfadeImage
          src={imageArray[bgIndex]}
          duration={200} // 200ms fade duration
          timingFunction="ease-in-out" // Smooth crossfade effect
          alt={textArray[bgIndex]}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} // Ensure the image fills the screen
          containerClass="absolute top-0 left-0 w-full h-full z-[-1]" // Use Tailwind classes for positioning
        />

        {/* Positioned text (absolute to avoid shifting content) */}
        <div className="absolute bottom-72 left-28 text-6xl text-white font-outfit z-10">
          <div className="flex flex-row items-center">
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
        <div className="absolute bottom-48 left-28 z-20">
          <Button
            asChild
            variant="ghost"
            className="bg-white/90  text-3xl px-12 py-8 text-black font-outfit cursor-pointer"
            onClick={() => goto(1)}

          >
            <div className="flex items-center space-x-2">
              <span className="font-bold">Explore</span>
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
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
