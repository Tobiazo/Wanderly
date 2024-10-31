import { getAllCities, getCities, getCity } from '@/dataAccess/getCities';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { City } from '@/types/city';
import { createSlice } from '@reduxjs/toolkit';

function timeout(delay: number) {
  return new Promise((res) => setTimeout(res, delay));
}

export const fetchCities = createAppAsyncThunk(
  'cities/fetchCities',
  async (filters: {
    currentPage: number;
    pageSize: number;
    continent: string;
    minInhabitants: number;
    maxInhabitants: number;
    sortOrder: 'asc' | 'desc';
    searchTerm: string;
  }) => {
    const { currentPage, pageSize, continent, maxInhabitants, minInhabitants, searchTerm, sortOrder } = filters;

    const cities = await getCities(
      currentPage,
      pageSize,
      continent,
      minInhabitants,
      maxInhabitants,
      sortOrder,
      searchTerm,
    );
    await timeout(1000);
    console.log(cities);
    return { cities, morePages: cities.data.cities?.length === pageSize };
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

export const fetchAllCities = createAppAsyncThunk(
  'cities/fetchAllCities',
  async () => {
    const cities = await getAllCities();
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
    currentPage: number;
    pageSize: number;
    continent: string;
    minInhabitants: number;
    maxInhabitants: number;
    sortOrder: 'asc' | 'desc';
    searchTerm: string;
  }) => {
    const { currentPage, pageSize, continent, maxInhabitants, minInhabitants, searchTerm, sortOrder } = filters;

    const cities = await getCities(
      currentPage,
      pageSize,
      continent,
      minInhabitants,
      maxInhabitants,
      sortOrder,
      searchTerm,
    );
    return { cities, morePages: cities.data.cities?.length === pageSize };
  },
);

interface CityState extends ThunkState {
  cities: City[];
  morePages: boolean;
}

const initialState: CityState = {
  cities: [],
  morePages: true,
  status: 'idle',
  error: null,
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
        state.cities.push(...(<[]>action.payload.cities.data.cities));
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
        state.cities = <[]>action.payload.cities.data.cities;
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
      })
      .addCase(fetchAllCities.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchAllCities.fulfilled, (state, action) => {
        state.status = 'idle';
        state.cities.push(...(<[]>action.payload.data.cities));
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
