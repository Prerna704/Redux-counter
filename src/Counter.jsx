import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./counterSlice";

function Counter() {
  const count = useSelector((state) => state.counter.value); //👉 Store se data uthana
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Count: {count}</h2>
    {/* “State change karo” */}
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}

export default Counter;
