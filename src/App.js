import React from "react";
import Counter from "./Counter";

function App() {
  return (
    <div>
      <h1>Redux Beginner App</h1>
      <Counter />
    </div>
  );
}

export default App;
/**
 * 
 * User clicks button
   ↓
dispatch(action)
   ↓
Reducer runs
   ↓
Store updates state
   ↓
useSelector gets new data
   ↓
Component re-renders

 */