import { login } from '@/dataAccess/login';
import { logout } from '@/dataAccess/logout';
import { verifyUser } from '@/dataAccess/user';
import { updateVisitedCity } from '@/dataAccess/visitedCities';
import { updateWantToVisitCity } from '@/dataAccess/wantToVisitCities';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { User } from '@/types/user';
import { createSlice } from '@reduxjs/toolkit';

export const userLoggedIn = createAppAsyncThunk(
  'auth/userLoggedIn',
  async (credentials: { username: string; password: string }) => {
    const { username, password } = credentials;
    return await login({ username, password });
  },
);

export const userLoggedOut = createAppAsyncThunk('auth/userLoggedOut', async () => {
  return await logout();
});

export const userUpdateWantToVisit = createAppAsyncThunk('auth/userUpdateWantToVisit', async (cityName: string) => {
  return await updateWantToVisitCity(cityName);
});

export const userUpdateVisited = createAppAsyncThunk('auth/userUpdateVisited', async (cityName: string) => {
  return await updateVisitedCity(cityName);
});

export const userVerifySession = createAppAsyncThunk('auth/userVerifySession', async (_, { rejectWithValue }) => {
  try {
    const response = await verifyUser();

    if (response.errors) {
      return rejectWithValue(response.errors[0].message || 'Session verification failed');
    }

    return response.data;
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message || 'An unexpected error occurred');
    }
    return rejectWithValue('An unknown error occurred');
  }
});

interface AuthState extends ThunkState {
  user: User | null;
}

const initialState: AuthState = {
  user: null,
  status: 'idle',
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(userLoggedIn.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(userLoggedIn.fulfilled, (state, action) => {
        state.status = 'success';
        state.user = action.payload.data.login;
      })
      .addCase(userLoggedIn.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })
      .addCase(userLoggedOut.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(userLoggedOut.fulfilled, (state) => {
        state.status = 'success';
        state.user = null;
      })
      .addCase(userLoggedOut.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })
      .addCase(userUpdateVisited.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(userUpdateVisited.fulfilled, (state, action) => {
        state.status = 'success';
        state.user = action.payload.data.user;
      })
      .addCase(userUpdateWantToVisit.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(userUpdateWantToVisit.fulfilled, (state, action) => {
        state.status = 'success';
        state.user = action.payload.data.user;
      })
      .addCase(userVerifySession.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(userVerifySession.fulfilled, (state, action) => {
        state.status = 'success';
        state.user = action.payload.user;
      })
      .addCase(userVerifySession.rejected, (state) => {
        state.status = 'failed';
        state.user = null;
        state.error = 'Session verification failed';
      });
  },
});

export const selectCurrentUser = (state: RootState) => state.auth.user;
export const selectAuthStatus = (state: RootState) => state.auth.status;

export default authSlice.reducer;
