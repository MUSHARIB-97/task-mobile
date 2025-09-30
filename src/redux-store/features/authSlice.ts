import { createSlice } from '@reduxjs/toolkit';
import { AuthState } from '../../types/authStypes';

const initialState: AuthState = {
  users: [],
  currentUser: null,
  isLoggedIn: false,
  error: null,
};

const AuthSlice = createSlice({
  name: 'authorization',
  initialState,
  reducers: {
    signUpUser: (state, action) => {
      const { email } = action.payload;
      const userExists = state.users.some(u => u.email === email);

      if (userExists) {
        state.error = 'User with this email already exists!';
      } else {
        state.users.push(action.payload);
        state.error = null;
      }
    },
    login: (state, action) => {
      const { email, password } = action.payload;
      const user = state.users.find(
        u => u.email === email && u.password === password,
      );

      if (user) {
        state.currentUser = user;
        state.isLoggedIn = true;
        state.error = null;
      } else {
        state.error = 'Invalid email or password';
      }
    },
    clearError: state => {
      state.error = null;
    },
    logout: state => {
      state.currentUser = null;
      state.isLoggedIn = false;
      state.error = null;
    },
  },
});

export const { signUpUser, login, clearError, logout } = AuthSlice.actions;
export default AuthSlice.reducer;
