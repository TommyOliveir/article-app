import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { articlesAPI } from 'config/API/articlesAPI';
import { Article } from 'types/entities/article';
import { isAxiosError, isErrorLoggable } from 'utils/utils';
import { RootState } from 'store/store';

interface InitialState {
  articles: Article[];
  loading: boolean;
  error: string | unknown;
  selectedArticle: Article | null;
}

const initialState: InitialState = {
  articles: [],
  loading: false,
  error: '',
  selectedArticle: null,
};

export const getAllArticles = createAsyncThunk<Article[], { pageNumber?: number } | undefined>(
  'article/getAllArticles',
  async ({ pageNumber } = {}, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.getAllArticlesAPI({ page: pageNumber });
      return response.data;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        return rejectWithValue(error.response?.data);
      }
      return rejectWithValue(error);
    }
  }
);

export const createArticle = createAsyncThunk<Article, Article, { state: RootState }>(
  'article/createArticle',
  async (values, { rejectWithValue, getState }) => {
    try {
      const { user } = getState().user;

      const response = await articlesAPI.createArticleAPI({ ...values, userId: user.id });
      toast.success('Article created succesfully');

      return response.data;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        toast.error(error.response?.data);
        return rejectWithValue(error.response?.data);
      }

      return rejectWithValue(error);
    }
  }
);

export const updateArticleViews = createAsyncThunk(
  'article/updateArticleViews',
  async ({ articleId }: { articleId: number }, { rejectWithValue, dispatch }) => {
    try {
      const article = await articlesAPI.getArticleByIdAPI({ id: articleId });

      const currentViews = article.data.views;
      const updateViews = currentViews + 1;

      const response = await articlesAPI.updateArticleViewsAPI({ id: articleId, views: updateViews });

      dispatch(getAllArticles());
      return response.data;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        return rejectWithValue(error.response?.data);
      }
      return error;
    }
  }
);

export const getArticle = createAsyncThunk(
  'article/getArticle',
  async ({ articleId }: { articleId: number }, { rejectWithValue }) => {
    try {
      const response = await articlesAPI.getArticleByIdAPI({ id: articleId });
      return response.data;
    } catch (error) {
      if (isAxiosError(error) && isErrorLoggable(error)) {
        return rejectWithValue(error.response?.data);
      }
      return rejectWithValue(error);
    }
  }
);

export const articleSlice = createSlice({
  name: 'article',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // get all Articles
      .addCase(getAllArticles.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(getAllArticles.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(getAllArticles.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = [...state.articles, ...action.payload];
        state.error = '';
      })

      // createArticle
      .addCase(createArticle.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(createArticle.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(createArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.articles = [action.payload, ...state.articles];
        state.error = '';
      })

      // updateArticleViews
      .addCase(updateArticleViews.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(updateArticleViews.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(updateArticleViews.fulfilled, (state, action) => {
        state.loading = false;
        const updateViews = [...state.articles].find((article) => article.id === action.payload.id);
        if (updateViews) {
          updateViews.views = action.payload.views + 1;
        }
        state.error = '';
      })

      // get Article
      .addCase(getArticle.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(getArticle.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(getArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.error = '';
        state.selectedArticle = action.payload;
      });
  },
});

export const { reset } = articleSlice.actions;
