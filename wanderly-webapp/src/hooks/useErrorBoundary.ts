import { useEffect, useState } from 'react';

export const useErrorBoundary = () => {
  const [hasError, setHasError] = useState(false);

  const resetError = () => setHasError(false);

  useEffect(() => {
    const errorHandler = (error: Event) => {
      console.error('Caught by Error Boundary:', error);
      setHasError(true);
    };

    window.addEventListener('error', errorHandler);

    return () => {
      window.removeEventListener('error', errorHandler);
    };
  }, []);

  return { hasError, resetError };
};
