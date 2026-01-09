/**Provider ka matlab:

Ab poori app ko Redux ka access mil gaya

*/
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { Provider } from "react-redux";
import { store } from "./store";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);

/**
 * 
 * Browser load
   ↓
index.js
   ↓
Provider (Redux connect)
   ↓
store.js (state ready)
   ↓
App.js
   ↓
Counter.jsx
   ↓
Button Click
   ↓
dispatch(action)
   ↓
counterSlice.js (logic)
   ↓
store update
   ↓
useSelector
   ↓
UI update

 * 
 */