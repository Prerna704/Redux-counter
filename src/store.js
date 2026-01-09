//Pure app ka global state container
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

/**
 * Store: Holds global application state

Reducer: Updates state based on action

useSelector: Reads data from store

useDispatch: Sends action to store

Provider: Connects Redux with React
 */
