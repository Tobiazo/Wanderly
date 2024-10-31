import { getCities, getCity } from '@/dataAccess/getCities';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { City } from '@/types/city';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export const fetchCities = createAppAsyncThunk(
  'cities/fetchCities',
  async () => {
    const cities = await getCities();
    console.log(cities);
    return cities;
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

export const fetchCity = createAppAsyncThunk(
  'cities/fetchCity',
  async (name: string) => {
    const city = await getCity(name);
    console.log(city);
    return city;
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

export const filterCities = createAppAsyncThunk(
  'cities/filterCities',
  async (filters: {
    continent: string;
    minInhabitants: number;
    maxInhabitants: number;
    sortOrder: 'asc' | 'desc';
    searchTerm: string;
  }) => {
    const { continent, maxInhabitants, minInhabitants, searchTerm, sortOrder } = filters;

    const cities = await getCities(continent, minInhabitants, maxInhabitants, sortOrder, searchTerm);
    console.log(cities);
    return cities;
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
        state.cities.push(...(<[]>action.payload.data.cities));
      })
      .addCase(fetchCities.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })
      .addCase(filterCities.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(filterCities.fulfilled, (state, action) => {
        state.status = 'success';
        state.cities = <[]>action.payload.data.cities;
      })
      .addCase(filterCities.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })
      .addCase(fetchCity.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchCity.fulfilled, (state, action) => {
        const city = action.payload.data.city;
        state.status = 'success';
        if (city) {
          state.cities = [city];
        }
      });
  },
});

export const { cityAdded } = citySlice.actions;

export default citySlice.reducer;

export const selectAllCities = (state: RootState) => state.cities.cities;

export const selectCityByName = (state: RootState, cityName: string) =>
  state.cities.cities.find((city) => city.name === cityName);

export const selectCityStatus = (state: RootState) => state.cities.status;
export const selectCityError = (state: RootState) => state.cities.error;
