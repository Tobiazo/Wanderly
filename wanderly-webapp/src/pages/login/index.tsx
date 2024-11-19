import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/components/login/loginForm';
import { Button } from '@/components/ui/button';
import loginBg from '@/assets/login_bg.jpg';

const LoginPage = () => {
  return (
    <article className="overflow-hidden h-screen">
      <img
        alt="City nightscape"
        src={loginBg}
        className="absolute inset-0 w-auto min-w-full h-full object-cover opacity-80 scale-115 -z-10"
      />

      <section className="relative flex h-full items-center justify-center w-full">
        <Card className="bg-opacity-90 dark:bg-opacity-80 md:w-1/3 md:min-w-96">
          <CardHeader>
            <CardTitle>Log in</CardTitle>
            <CardDescription>Log in to Wanderly!</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
          <CardFooter className="flex justify-center">
            Don&apos;t have an account?
            <Button asChild variant="link" className="text-md cursor-not-allowed">
              Sign up here
            </Button>
          </CardFooter>
        </Card>
      </section>
    </article>
  );
};

export default LoginPage;
