import { createAsyncThunk } from '@reduxjs/toolkit';
import { AppDispatch, RootState } from '../store';

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
}>();

export interface ThunkState {
  status: 'idle' | 'pending' | 'success' | 'failed';
  error: string | null;
}
