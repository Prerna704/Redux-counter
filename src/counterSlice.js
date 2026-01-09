//state kaisi hogi

//kaise change hogi
/**
 * counterSlice.js kya karta hai?

✔ State define karta hai
✔ Action banata hai
✔ Reducer banata hai

 */
import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    increment: (state) => {
      state.value = state.value + 1;
    },
    decrement: (state) => {
      state.value = state.value - 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
