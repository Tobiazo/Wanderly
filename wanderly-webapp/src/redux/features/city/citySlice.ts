import { getCities } from '@/dataAccess/getCities';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { City } from '@/types/city';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const fetchCities = createAppAsyncThunk(
  'cities/fetchCities',
  async () => {
    return await getCities();
  },
  {
    condition(_, api) {
      const cityStatus = selectCityStatus(api.getState());
      if (cityStatus !== 'idle') {
        return false;
      }
    },
  },
);

interface CityState extends ThunkState {
  cities: City[];
}

const initialState: CityState = {
  cities: [],
  status: 'idle',
  error: null,
};

const citySlice = createSlice({
  name: 'cities',
  initialState,
  reducers: {
    cityAdded: {
      reducer(state, action: PayloadAction<City>) {
        state.cities.push(action.payload);
      },
      prepare(city: City) {
        return {
          payload: {
            ...city,
          },
        };
      },
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCities.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.status = 'success';
        state.cities.push(...action.payload);
      })
      .addCase(fetchCities.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export const { cityAdded } = citySlice.actions;

export default citySlice.reducer;

export const selectAllPosts = (state: RootState) => state.cities.cities;

export const selectCityByName = (state: RootState, cityName: string) =>
  state.cities.cities.find((city) => city.name === cityName);

export const selectCityStatus = (state: RootState) => state.cities.status;
export const selectCityError = (state: RootState) => state.cities.error;
