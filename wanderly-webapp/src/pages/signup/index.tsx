import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SignUpForm } from '@/components/login/signupForm';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { pathUrl } from '@/lib/utils';
import loginBg from '@/assets/login_bg.jpg';

const SignupPage = () => {
  return (
    <article className="overflow-hidden h-screen">
      <img
        alt="Landscape"
        src={loginBg}
        className="absolute top-0 left-0 w-auto min-w-full h-full object-cover opacity-80 scale-115 -z-10"
      />
      <section className="flex h-screen items-center justify-center w-full">
        <Card className="w-1/2">
          <CardHeader>
            <CardTitle>Sign up</CardTitle>
            <CardDescription>Sign up to create your Wanderly account</CardDescription>
          </CardHeader>
          <CardContent>
            <SignUpForm />
          </CardContent>
          <CardFooter className="flex justify-end">
            Already have an account?{' '}
            <Button asChild variant="link" className="text-md">
              <Link to={pathUrl('/login')}>Log in here</Link>
            </Button>
          </CardFooter>
        </Card>
      </section>
    </article>
  );
};

export default SignupPage;
