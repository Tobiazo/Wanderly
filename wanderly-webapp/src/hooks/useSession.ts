import { selectAuthStatus, userVerifySession } from '@/redux/features/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useEffect, useState, useRef } from 'react';

export const useSession = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const userStatus = useAppSelector(selectAuthStatus);
  const [isLoggedIn, setIsLoggedIn] = useState(Boolean(user));

  const hasVerifiedSession = useRef(false);

  useEffect(() => {
    if (!user && !hasVerifiedSession.current) {
      dispatch(userVerifySession());
      hasVerifiedSession.current = true;
    }
  }, [dispatch, user]);

  useEffect(() => {
    setIsLoggedIn(Boolean(user));
  }, [user]);

  return { user, isLoggedIn, userStatus };
};
