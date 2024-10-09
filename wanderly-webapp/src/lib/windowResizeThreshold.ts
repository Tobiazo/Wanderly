import { useEffect, useRef, useState } from 'react';

const useWindowResizeThreshold = (threshold: number): boolean => {
  const [isMobileSize, setIsMobileSize] = useState<boolean>(window.innerWidth <= threshold);
  const prevWidth = useRef<number>(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      const currWidth = window.innerWidth;
      if (currWidth <= threshold && prevWidth.current > threshold) {
        setIsMobileSize(true);
      } else if (currWidth > threshold && prevWidth.current <= threshold) {
        setIsMobileSize(false);
      }
      prevWidth.current = currWidth;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [threshold]); // Added `threshold` to the dependency array

  return isMobileSize;
};

export default useWindowResizeThreshold;
