import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/redux/features/auth/authSlice';
import cityReducer from '@/redux/features/city/citySlice';
import continentReducer from '@/redux/features/continents/continentSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cities: cityReducer,
    continents: continentReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
