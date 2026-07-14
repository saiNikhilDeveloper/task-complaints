import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import { authApi } from "../services/authApi";
import { adminApi } from "../services/adminApi";
import { complaintApi } from "../services/complaintApi";
import { managerApi } from "../services/managerApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
    [complaintApi.reducerPath]: complaintApi.reducer,
    [managerApi.reducerPath]: managerApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      adminApi.middleware,
      complaintApi.middleware,
      managerApi.middleware
    ),
});