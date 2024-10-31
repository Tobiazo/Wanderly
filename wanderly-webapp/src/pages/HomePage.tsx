import { useRef } from 'react';

import { CityGrid } from '../components/gridViewComponents/CityGrid';
import TypewriterView from '@/components/typewriterView';
import useScrollSnap from 'react-use-scroll-snap';

function App() {
  const containerRef = useRef(null);
  const { goto } = useScrollSnap({ ref: containerRef, duration: 100 });

  return (
    <div className="flex flex-col w-full" ref={containerRef}>
      <section>
        <TypewriterView goto={goto} />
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
