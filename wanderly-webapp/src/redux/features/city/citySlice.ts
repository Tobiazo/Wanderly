import { getAllCities, getCities, getCity } from '@/dataAccess/cities';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { City, Filters } from '@/types/city';
import { createSlice } from '@reduxjs/toolkit';

export const fetchCities = createAppAsyncThunk(
  'cities/fetchCities',
  async (filters: {
    currentPage: number;
    pageSize: number;
    continent: string;
    sortOrder: 'asc' | 'desc' | 'population-asc' | 'population-desc';
    searchTerm: string;
  }) => {
    const { currentPage, pageSize, continent, searchTerm, sortOrder } = filters;

    const cities = await getCities(currentPage, pageSize, continent, sortOrder, searchTerm);
    return {
      cities,
      morePages: cities.data.cities.cities?.length === pageSize,
      filters: cities.data?.cities.filters,
      resultSize: cities.data.cities.amount,
    };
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

export const fetchAllCities = createAppAsyncThunk('cities/fetchAllCities', async () => {
  const cities = await getAllCities();
  return cities;
});

export const fetchCity = createAppAsyncThunk(
  'cities/fetchCity',
  async (name: string, { rejectWithValue }) => {
    try {
      const city = await getCity(name);
      return city;
    } catch (error) {
      return rejectWithValue(`An unknown error occurred! ${error}`);
    }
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
    currentPage: number;
    pageSize: number;
    continent: string;
    sortOrder: 'asc' | 'desc' | 'population-desc' | 'population-asc';
    searchTerm: string;
  }) => {
    const { currentPage, pageSize, continent, searchTerm, sortOrder } = filters;

    const cities = await getCities(currentPage, pageSize, continent, sortOrder, searchTerm);
    return {
      cities,
      morePages: cities.data.cities.cities?.length === pageSize,
      filters: cities.data?.cities.filters,
      resultSize: cities.data.cities.amount,
    };
  },
);

interface CityState extends ThunkState {
  cities: City[];
  morePages: boolean;
  filters: Filters;
  resultSize: number;
}

const initialState: CityState = {
  cities: [],
  morePages: true,
  status: 'idle',
  error: null,
  resultSize: 0,
  filters: {},
};

const citySlice = createSlice({
  name: 'cities',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCities.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchCities.fulfilled, (state, action) => {
        state.status = 'idle';
        state.morePages = action.payload.morePages;
        state.cities.push(...(<[]>action.payload.cities.data.cities.cities));
        state.resultSize = action.payload.cities.data.cities.amount;
        state.filters = action.payload.cities.data.cities.filters;
      })
      .addCase(fetchCities.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })
      .addCase(filterCities.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(filterCities.fulfilled, (state, action) => {
        state.status = 'idle';
        state.morePages = action.payload.morePages;
        state.cities = <[]>action.payload.cities.data.cities.cities;
        state.resultSize = action.payload.cities.data.cities.amount;
        state.filters = action.payload.cities.data.cities.filters;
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
          const cityExists = state.cities.some((existingCity) => existingCity.name === city.name);
          if (!cityExists) {
            state.cities.push(city);
          }
          state.cities.sort((a, b) => a.name.localeCompare(b.name));
        }
      })
      .addCase(fetchCity.rejected, (state) => {
        state.status = 'failed';
        state.error = 'An error has occured!';
      })
      .addCase(fetchAllCities.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchAllCities.fulfilled, (state, action) => {
        state.status = 'idle';
        state.cities.push(...(<[]>action.payload.data.cities.cities));
      })
      .addCase(fetchAllCities.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export default citySlice.reducer;

export const selectAllCities = (state: RootState) => state.cities.cities;

export const selectCityByName = (state: RootState, cityName: string) =>
  state.cities.cities.find((city) => city.name === cityName);

export const selectCityStatus = (state: RootState) => state.cities.status;
export const selectCityError = (state: RootState) => state.cities.error;
export const selectMoreCityPages = (state: RootState) => state.cities.morePages;
export const selectCityQuerySize = (state: RootState) => state.cities.resultSize;
export const selectAllowedQueryFilters = (state: RootState) => state.cities.filters;
