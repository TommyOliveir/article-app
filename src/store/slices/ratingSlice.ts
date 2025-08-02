import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ratingsAPI } from 'config/API/ratingsAPI';
import { RootState } from 'store/store';
import { Rating, RatingState } from 'types/entities/rating';
import { User } from 'types/entities/user';
import { isAxiosError, isErrorLoggable } from 'utils/utils';

interface RatingSliceState {
  ratings: RatingState[];
  loading: boolean;
  error: string | unknown;
}

const initialState: RatingSliceState = {
  ratings: [],
  loading: false,
  error: '',
};

export const addArticleRating = createAsyncThunk<Rating, RatingState, { state: RootState }>(
  'article/addArticleRating',
  async ({ rating }, { getState, rejectWithValue }) => {
    const { user, article: selectedArticle } = getState();

    if (!selectedArticle.selectedArticle?.id) throw new Error('articleId is undefined');

    try {
      const response = await ratingsAPI.addArticleRating({
        rating,
        articleId: selectedArticle.selectedArticle?.id,
        userId: user.user.id,
      });
      return response.data;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        return rejectWithValue(error.response?.data);
      }
      return rejectWithValue(error);
    }
  }
);

export const getAllRatings = createAsyncThunk('article/getAllRatings', async (_, { rejectWithValue }) => {
  try {
    const response = await ratingsAPI.getAllRatings();
    return response.data;
  } catch (error) {
    if (isAxiosError(error) && isErrorLoggable(error)) {
      return rejectWithValue(error.response?.data);
    }
    return rejectWithValue(error);
  }
});

export const hasRatedSelector = (state: RootState, user: User, targetId: number) =>
  state.rating.ratings.some((rating: RatingState) => rating.userId === user?.id && rating.articleId === targetId);

export const currentRatingSelector =
  ((state: RootState, targetId: number) =>
    state.rating.ratings.find((item: RatingState) => item.articleId === targetId)?.rating) || 0;

export const ratingSlice = createSlice({
  name: 'rating',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addArticleRating.fulfilled, (state, action) => {
        state.loading = false;
        state.ratings = [...state.ratings, { userId: action.payload.userId, rating: action.payload.rating }];
        state.error = '';
      })
      .addCase(getAllRatings.fulfilled, (state, action) => {
        state.loading = false;
        state.ratings = action.payload;
        state.error = '';
      })
      .addCase(addArticleRating.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(getAllRatings.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(addArticleRating.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(getAllRatings.pending, (state) => {
        state.loading = true;
        state.error = '';
      });
  },
});
