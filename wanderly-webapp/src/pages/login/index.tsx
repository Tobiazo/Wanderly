import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { LoginForm } from '@/pages/login/loginForm';
import { Button } from '@/components/ui/button';
import loginBg from '@/assets/login_bg.jpg';

const LoginPage = () => {
  return (
    <article className="overflow-hidden h-screen">
      <div className="absolute inset-0 -z-10">
        <img
          alt="City nightscape"
          src={loginBg}
          className="w-auto min-w-full h-full object-cover opacity-60 scale-115"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>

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
