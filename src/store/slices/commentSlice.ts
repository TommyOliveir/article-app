import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { commentsAPI } from 'config/API/commentsAPI';
import { RootState } from 'store/store';
import { Article } from 'types/entities/article';
import { Comment, DeleteComment, UpdateComment } from 'types/entities/comment';
import { isAxiosError, isErrorLoggable } from 'utils/utils';

interface CommentSliceState {
  comments: Comment[];
  loading: boolean;
  error: string | unknown | AxiosError;
}

const initialState: CommentSliceState = {
  comments: [],
  loading: false,
  error: '',
};

export const getAllComments = createAsyncThunk('comment/getAllComments', async (_, { rejectWithValue }) => {
  try {
    const response = await commentsAPI.getAllComments();

    return response.data;
  } catch (error) {
    if (isAxiosError(error) && isErrorLoggable(error)) {
      return rejectWithValue(error.response?.data);
    }
    return rejectWithValue(error);
  }
});

export const addComment = createAsyncThunk<null, Partial<Comment>, { state: RootState }>(
  'article/addComment',
  async ({ comment }, { getState, rejectWithValue, dispatch }) => {
    const { user, article: selectedArticle } = getState();

    if (!selectedArticle.selectedArticle?.id || !comment) throw new Error('articleId or comment is undefined');

    try {
      await commentsAPI.addComment({
        comment,
        articleId: selectedArticle.selectedArticle?.id,
        userId: user.user?.id,
      });

      dispatch(getAllComments());

      return null;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        return rejectWithValue(error.response?.data);
      }
      return rejectWithValue(error);
    }
  }
);

export const deleteComment = createAsyncThunk<null, DeleteComment>(
  'article/deleteComment',
  async ({ id }, { rejectWithValue, dispatch }) => {
    if (!id) throw new Error('id is undefined');
    try {
      await commentsAPI.deleteComment(id);

      dispatch(getAllComments());

      return null;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        return rejectWithValue(error.response?.data);
      }
      return rejectWithValue(error);
    }
  }
);

export const updateComment = createAsyncThunk<null, UpdateComment>(
  'article/updateComment',
  async ({ id, comment }, { rejectWithValue, dispatch }) => {
    try {
      await commentsAPI.updateComment({ id, comment });

      dispatch(getAllComments());

      return null;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        return rejectWithValue(error.response?.data);
      }
      return rejectWithValue(error);
    }
  }
);

export const commentSlice = createSlice({
  name: 'comment',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // get all comments action
      .addCase(getAllComments.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(getAllComments.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(getAllComments.fulfilled, (state, action) => {
        state.loading = false;
        state.comments = action.payload;
        state.error = '';
      })
      // add comment action
      .addCase(addComment.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(addComment.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(addComment.fulfilled, (state) => {
        state.loading = false;
        state.error = '';
      })
      // delete comment action
      .addCase(deleteComment.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(deleteComment.fulfilled, (state) => {
        state.loading = false;
        state.error = '';
      });
  },
});

export const commentsState = (state: RootState) => state.comment.comments;
export const commentArticleId = (_: unknown, articleId: Article['id']) => articleId;

export const filteredCommentSelectorByArticleId = createSelector(
  [commentsState, commentArticleId],
  (comments, articleId) => comments.filter((item) => item.articleId === articleId)
);
