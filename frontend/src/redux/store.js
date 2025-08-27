import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/authSlice'
import { authApi } from "../features/auth/authApi";
import { adminApi } from "../features/admin/adminApi";
import { customerApi } from "../features/cutomer/customerApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [adminApi.reducerPath]:adminApi.reducer,
    [customerApi.reducerPath]:customerApi.reducer

  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(adminApi.middleware)
      .concat(customerApi.middleware)
      
})