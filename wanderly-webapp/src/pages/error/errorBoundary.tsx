// useErrorBoundary.tsx
import { useState, useEffect, ReactNode } from 'react';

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

interface ErrorBoundaryProps {
  children: ReactNode;
}

const ErrorBoundary: React.FC<ErrorBoundaryProps> = ({ children }) => {
  const { hasError, resetError } = useErrorBoundary();

  if (hasError) {
    return (
      <section>
        <h1>Oops! Something went wrong. Please try again later.</h1>
        <button onClick={resetError}>Retry</button>
      </section>
    );
  }

  return <>{children}</>;
};

export default ErrorBoundary;
