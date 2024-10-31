import { getCountries } from '@/dataAccess/getCountries';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { Country } from '@/types/country';
import { createSlice } from '@reduxjs/toolkit';

export const fetchCountries = createAppAsyncThunk(
  'countries/fetchCountries',
  async () => {
    const countries = await getCountries();
    return countries;
  },
  {
    condition(_, { getState }) {
      const countryStatus = selectCountryStatus(getState());
      if (countryStatus !== 'idle') {
        return false;
      }
    },
  },
);

interface CountryState extends ThunkState {
  countries: Country[];
}

const initialState: CountryState = {
  countries: [],
  status: 'idle',
  error: null,
};

const countrySlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {
    resetCountries: (state) => {
      state.countries = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.status = 'success';
        state.countries = action.payload as Country[];
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Something went wrong';
      });
  },
});

export const { resetCountries } = countrySlice.actions;

export default countrySlice.reducer;

export const selectAllCountries = (state: RootState) => state.countries.countries;
export const selectCountryStatus = (state: RootState) => state.countries.status;
export const selectCountryError = (state: RootState) => state.countries.error;
