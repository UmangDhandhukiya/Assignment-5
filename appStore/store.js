import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";

/**
 * Creates and configures the Redux store for the application.
 * Parameters: None.
 * The function uses Redux Toolkit's configureStore to set up the root reducer, connecting the 'users' state slice managed by 'userReducer'.
 */
export const store = configureStore({
  reducer: { users: userReducer },
});
