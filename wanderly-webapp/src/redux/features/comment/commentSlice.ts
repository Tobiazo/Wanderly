import { createComment, deleteComment, getCommentsByCity, updateComment } from '@/dataAccess/comments';
import { RootState } from '@/redux/store';
import { createAppAsyncThunk, ThunkState } from '@/redux/thunk';
import { createSelector, createSlice } from '@reduxjs/toolkit';
import { Comment } from '@/types/comment';

export const fetchCommentsbyCity = createAppAsyncThunk(
  'comments/fetchComments',
  async (cityId: string) => {
    const comments = await getCommentsByCity(cityId);
    return comments;
  },
  {
    condition(_, api) {
      const commentStatus = selectCommentsStatus(api.getState());
      if (commentStatus !== 'idle') {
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
}

const initialState: CommentState = {
  comments: [],
  status: 'idle',
  error: null,
};

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCommentsbyCity.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(fetchCommentsbyCity.fulfilled, (state, action) => {
        state.status = 'success';
        state.comments = action.payload;
      })
      .addCase(fetchCommentsbyCity.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong fetching comments';
      })
      .addCase(createCommentThunk.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(createCommentThunk.fulfilled, (state, action) => {
        state.status = 'success';
        state.comments.push(action.payload);
      })
      .addCase(createCommentThunk.rejected, (state) => {
        state.status = 'pending';
      })
      .addCase(deleteCommentThunk.fulfilled, (state, action) => {
        state.comments = state.comments.filter((comment) => comment.id !== action.meta.arg.commentId);
      })
      .addCase(updateCommentThunk.pending, (state) => {
        state.status = 'pending';
      })
      .addCase(updateCommentThunk.fulfilled, (state, action) => {
        const updatedComment = action.payload;
        const index = state.comments.findIndex((comment) => comment.id === updatedComment.id);
        if (index !== -1) {
          state.comments[index] = updatedComment;
        }
        state.status = 'success';
      })
      .addCase(updateCommentThunk.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong updating comments';
      });
  },
});

export default commentsSlice.reducer;

export const selectCommentsStatus = (state: RootState) => state.comments.status;
export const selectCommentsError = (state: RootState) => state.comments.error;
export const selectAllComments = (state: RootState) => state.comments.comments;
export const selectCommentByCity = (cityId: string) =>
  createSelector([selectAllComments], (comments: Comment[]) => comments.filter((comment) => comment.cityId === cityId));
