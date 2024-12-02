import { ReactNode } from 'react';
import { useErrorBoundary } from '@/hooks/useErrorBoundary';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import loginBg from '@/assets/login-bg.jpg';

interface ErrorBoundaryProps {
  children: ReactNode;
}

const ErrorBoundary: React.FC<ErrorBoundaryProps> = ({ children }) => {
  const { hasError, resetError } = useErrorBoundary();

  if (hasError) {
    return (
      <article className="overflow-hidden h-screen">
        <img
          alt="City nightscape"
          src={loginBg}
          className="absolute inset-0 w-auto min-w-full h-full object-cover opacity-80 scale-115 -z-10"
        />
        <article className="relative flex h-full items-center justify-center w-full">
          <Card className="bg-opacity-90 dark:bg-opacity-80 md:w-1/3 md:min-w-96">
            <CardHeader>
              <CardTitle>Oops! Something went wrong</CardTitle>
              <CardDescription>Please try again later.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={resetError}>Try again</Button>
            </CardContent>
          </Card>
        </article>
      </article>
    );
  }

  return <>{children}</>;
};

export default ErrorBoundary;
