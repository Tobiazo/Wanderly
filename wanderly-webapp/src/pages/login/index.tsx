import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from './loginForm';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { pathUrl } from '@/lib/utils';

const LoginPage = () => {
  return (
    <div className="flex h-screen items-center justify-center w-full">
      <Card className="w-1/2">
        <CardHeader>
          <CardTitle>Log in</CardTitle>
          <CardDescription>Log in to Wanderly</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
        <CardFooter className="flex justify-end">
          Dont have an account?{' '}
          <Button asChild variant="link" className="text-md">
            <Link to={pathUrl('/signup')}>Sign up here</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginPage;
