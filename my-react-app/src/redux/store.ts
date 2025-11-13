import { configureStore } from "@reduxjs/toolkit";
import CommentsSlice from "./slices/commentsSlice";
import { commentsApi } from "../services/commentsFetch";

export const store = configureStore({
  reducer: {
    [commentsApi.reducerPath]: commentsApi.reducer,
    comments: CommentsSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(commentsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;