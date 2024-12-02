import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import loginBg from '@/assets/login-bg.jpg';

const NotFound = () => {
  const navigate = useNavigate();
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
            <CardTitle>You seem to be lost. There's nothing here</CardTitle>
            <CardDescription>404: Page not found!</CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              onClick={() => {
                navigate('/project2');
              }}
            >
              Go back home
            </Button>
          </CardContent>
        </Card>
      </article>
    </article>
  );
};

export default NotFound;
