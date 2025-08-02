import { configureStore } from '@reduxjs/toolkit';
import { userSlice } from './slices/userSlice';
import { authSlice } from './slices/authSlice';
import { articleSlice } from './slices/articleSlice';
import { ratingSlice } from './slices/ratingSlice';
import { commentSlice } from './slices/commentSlice';
import { modalSlice } from './slices/modalSlice';

export const store = configureStore({
  reducer: {
    user: userSlice.reducer,
    auth: authSlice.reducer,
    article: articleSlice.reducer,
    rating: ratingSlice.reducer,
    comment: commentSlice.reducer,
    modal: modalSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
