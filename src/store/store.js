import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/userDetailsSlice";

export const store = configureStore({
  reducer: {
   app: userReducer
  },
});
