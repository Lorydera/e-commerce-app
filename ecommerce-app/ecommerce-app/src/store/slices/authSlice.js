import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null, // { uid, email } shape mirrored from Firebase's user object
    status: "loading", // 'loading' | 'authenticated' | 'unauthenticated'
    error: null,
  },
  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.status = action.payload ? "authenticated" : "unauthenticated";
      state.error = null;
    },
    setAuthError(state, action) {
      state.error = action.payload;
    },
  },
});

export const { setUser, setAuthError } = authSlice.actions;
export default authSlice.reducer;
