import { selectAuthStatus, userVerifySession } from '@/redux/features/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useEffect, useState } from 'react';

export const useSession = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const userStatus = useAppSelector(selectAuthStatus);
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(user));

  useEffect(() => {
    if (!user) {
      dispatch(userVerifySession());
    }
    if (userStatus === 'failed') {
      setIsLoggedIn(false);
    }
  }, [dispatch, user]);

  useEffect(() => {
    setIsLoggedIn(Boolean(user));
  }, [user]);

  return { user, isLoggedIn, userStatus };
};
