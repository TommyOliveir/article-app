import { createSlice } from '@reduxjs/toolkit';
import { User } from 'types/entities/user';

interface UserSliceState {
  loading: boolean;
  user: User;
  error: string;
}

const user = (() => {
  const lsUser = localStorage.getItem('user');

  if (lsUser === null) {
    return [];
  }

  return JSON.parse(lsUser);
})();

const initialState: UserSliceState = {
  loading: false,
  user: user ? user.user : null,
  error: '',
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.user = action.payload.user;
    },
  },
});

export const { setUserData } = userSlice.actions;
