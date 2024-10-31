import { getContinents } from '@/dataAccess/getContinents';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { Continent } from '@/types/continent';
import { createSlice } from '@reduxjs/toolkit';

export const fetchContinents = createAppAsyncThunk(
  'continents/fetchContinents',
  async () => {
    const continents = await getContinents();
    return continents;
  },
  {
    condition(_, api) {
      const continentStatus = selectContinentStatus(api.getState());
      if (continentStatus !== 'idle') {
        return false;
      }
    },
  },
);

interface ContinentState extends ThunkState {
  continents: Continent[];
}

const initialState: ContinentState = {
  continents: [],
  status: 'idle',
  error: null,
};

const continentSlice = createSlice({
  name: 'cities',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContinents.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchContinents.fulfilled, (state, action) => {
        state.status = 'success';
        state.continents.push(...(<[]>action.payload));
      })
      .addCase(fetchContinents.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export default continentSlice.reducer;

export const selectAllContinents = (state: RootState) => state.continents.continents;

export const selectContinentStatus = (state: RootState) => state.continents.status;
export const selectContinentError = (state: RootState) => state.continents.error;
