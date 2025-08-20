import { createSlice } from '@reduxjs/toolkit';
import { userLogin, registerUser, fetchUserProfile, refreshtoken, userLogout } from './authActions';
import Cookies from "js-cookie"

const access_token = Cookies.get('access_token') || null;
const refresh_token = Cookies.get('refresh_token') || null;
const userInfo = Cookies.get('userInfo')? JSON.parse(Cookies.get('userInfo')) : {};


const initialState = {
  loading: false,
  userInfo: userInfo, // For user object
  access_token: access_token,  // For storing JWT
  refresh_token: refresh_token,
  error: null,
  success: false, // For monitoring the registration process
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Login user
    builder
      .addCase(userLogin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userLogin.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.access_token = payload.access_token;
        state.refresh_token = payload.refresh_token;

      })
      .addCase(userLogin.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      // Register user
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(registerUser.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
     // User Info
     .addCase(fetchUserProfile.pending,(state)=>{
      state.loading = true;
      state.error = null;
     })
     .addCase(fetchUserProfile.fulfilled,(state,{payload})=>{
      state.loading = false;
      state.userInfo = payload;
     })
     .addCase(fetchUserProfile.rejected,(state,{payload})=>{
      state.loading = false;
      state.error = payload;
     })
     //refresh token
     .addCase(refreshtoken.pending,(state)=>{
      state.loading = true;
      state.error = null;
     })
     .addCase(refreshtoken.fulfilled,(state,{payload})=>{
      state.loading = false;
      state.refresh_token = payload.refresh_token;
      state.access_token = payload.access_token;
     })
     .addCase(refreshtoken.rejected,(state,{payload})=>{
      state.error = payload;
      state.loading = false;
      state.access_token = null;
      state.refresh_token = null;
      state.userInfo = {};
     })
     // logout token
     .addCase(userLogout.fulfilled,(state,{payload})=>{
      state.error = null;
      state.loading = false;
      state.access_token = null;
      state.refresh_token = null;
      state.success = false;
      state.userInfo = {};
     })
     ;   
  },
});

export default authSlice.reducer;
