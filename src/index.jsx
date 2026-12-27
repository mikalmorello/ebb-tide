import React from 'react';
import { createRoot } from 'react-dom/client';
import App from "./components/App";  
import { legacy_createStore as createStore } from "redux";
import { Provider } from "react-redux";
import rootReducer from "./rootReducer";


// Variables
const store = createStore(rootReducer, window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__())

// APP
createRoot(document.getElementById('app')).render(
  <Provider store={store}>
    <App />
  </Provider>
);

