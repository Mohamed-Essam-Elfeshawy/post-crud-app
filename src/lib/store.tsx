import { configureStore } from "@reduxjs/toolkit";
import { authentication } from "./AuthenticationSlice";
import { Posts } from "./PostsSlice";

export const store = configureStore({
  reducer: {
    [authentication.reducerPath]: authentication.reducer,
    [Posts.reducerPath]: Posts.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat([authentication.middleware, Posts.middleware]),
});

export default store;
