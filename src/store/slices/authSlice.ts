import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { authAPI } from 'config/API/authAPI';
import { LoginReponse, User, UserLoggedIn } from 'types/entities/user';
import { AxiosError } from 'axios';
import { isAxiosError, isErrorLoggable } from 'utils/utils';
import { setUserData } from './userSlice';
import { onCloseModal } from './modalSlice';

interface AuthSliceState {
  token: string | null;
  loading: boolean;
  error: string | unknown | AxiosError;
}

const user = (() => {
  const lsUser = localStorage.getItem('user');

  if (lsUser === null) {
    return [];
  }

  return JSON.parse(lsUser);
})();

const initialState: AuthSliceState = {
  token: user.accessToken || null,
  loading: false,
  error: '',
};

export const loginUser = createAsyncThunk<LoginReponse, UserLoggedIn>(
  'login/loginUser',
  async (values, { rejectWithValue, dispatch }) => {
    try {
      const response = await authAPI.logInUserAPI(values);
      toast.success('Login succesfully');
      localStorage.setItem('user', JSON.stringify(response.data));
      dispatch(setUserData(response.data));
      dispatch(onCloseModal());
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

export const registerUser = createAsyncThunk<LoginReponse, Partial<User>>(
  'user/registerUser',
  async (values, { rejectWithValue, dispatch }) => {
    try {
      const response = await authAPI.registerUserAPI(values);
      toast.success('Registered succesfully');
      localStorage.setItem('user', JSON.stringify(response.data));
      dispatch(setUserData(response.data));
      return response.data;
    } catch (error: any) {
      if (isAxiosError(error) && typeof error.response?.data === 'string') {
        toast.error(error.response?.data);
        return rejectWithValue(error.response?.data);
      }
      return rejectWithValue(error);
    }
  }
);

export const authSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    logoutUser: (state) => {
      state.token = null;
      localStorage.removeItem('user');
      toast.success('You have logged out');
    },
  },
  extraReducers: (builder) => {
    builder
      // login user
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.token = action.payload.accessToken;
        state.loading = true;
        return state;
      })

      // register user
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.token = action.payload.accessToken;
        state.loading = true;
        return state;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});

export const { logoutUser } = authSlice.actions;
