import { userLoggedOut, userVerifySession } from '@/redux/features/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useEffect, useState } from 'react';

export const useSession = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(user));

  useEffect(() => {
    const fetchSession = async () => {
      try {
        await dispatch(userVerifySession());
        setIsLoggedIn(true);
      } catch (error) {
        console.error('Session check failed', error);
        dispatch(userLoggedOut());
        setIsLoggedIn(false);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSession();
  }, [dispatch]);

  useEffect(() => {
    setIsLoggedIn(Boolean(user));
  }, [user]);

  return { user, isLoggedIn, isLoading };
};
