import { createComment, deleteComment, getCommentsByCity, updateComment } from '@/dataAccess/comments';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { createSlice } from '@reduxjs/toolkit';
import { Comment } from '@/types/comment';

export const fetchCommentsbyCity = createAppAsyncThunk(
  'comments/fetchComments',
  async (cityId: string) => {
    const comments = await getCommentsByCity(cityId);
    return comments;
  },
  {
    condition(cityId, api) {
      const state = api.getState();
      const cityStatus = state.comments.statusByCity[cityId];
      if (cityStatus === 'pending' || cityStatus === 'success') {
        return false;
      }
    },
  },
);

export const createCommentThunk = createAppAsyncThunk(
  'comments/createComment',
  async ({ description, rating, cityName }: { description: string; rating: number; cityName: string }) => {
    const comment = await createComment({ description, rating, cityName });
    return comment;
  },
);

export const updateCommentThunk = createAppAsyncThunk(
  'comments/updateComment',
  async ({ description, rating, cityName }: { description: string; rating: number; cityName: string }) => {
    const updatedComment = await updateComment({ description, rating, cityName });
    return updatedComment;
  },
);

export const deleteCommentThunk = createAppAsyncThunk(
  'comments/deleteComment',
  async ({ commentId }: { commentId: number }) => {
    const comment = await deleteComment(commentId);
    return comment;
  },
);

interface CommentState extends ThunkState {
  comments: Comment[];
  statusByCity: Record<string, 'idle' | 'pending' | 'success' | 'failed'>;
}

const initialState: CommentState = {
  comments: [],
  status: 'idle',
  error: null,
  statusByCity: {},
};

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsbyCity.pending, (state, action) => {
        const cityId = action.meta.arg;
        state.statusByCity[cityId] = 'pending';
      })
      .addCase(fetchCommentsbyCity.fulfilled, (state, action) => {
        const cityId = action.meta.arg;
        state.statusByCity[cityId] = 'success';
        state.comments = [...state.comments.filter((comment) => comment.cityId !== cityId), ...action.payload];
      })
      .addCase(fetchCommentsbyCity.rejected, (state, action) => {
        const cityId = action.meta.arg;
        state.statusByCity[cityId] = 'failed';
        state.error = action.error.message ?? `Failed to fetch comments for city ${cityId}`;
      })
      .addCase(createCommentThunk.fulfilled, (state, action) => {
        state.comments.push(action.payload);
      })
      .addCase(deleteCommentThunk.fulfilled, (state, action) => {
        const commentId = action.meta.arg.commentId;
        state.comments = state.comments.filter((comment) => comment.id !== commentId);
      })
      .addCase(updateCommentThunk.fulfilled, (state, action) => {
        const updatedComment = action.payload;
        const index = state.comments.findIndex((comment) => comment.id === updatedComment.id);
        if (index !== -1) {
          state.comments[index] = updatedComment;
        }
      });
  },
});

export default commentsSlice.reducer;

export const selectCityCommentsStatus = (state: RootState, cityId: string) =>
  state.comments.statusByCity[cityId] ?? 'idle';
export const selectCommentsError = (state: RootState) => state.comments.error;
export const selectAllComments = (state: RootState) => state.comments.comments;
export const selectCommentByCity = (state: RootState, cityId: string) =>
  state.comments.comments.filter((comment) => comment.cityId === cityId);
