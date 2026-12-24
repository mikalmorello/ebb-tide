import { combineReducers } from "redux"
import api from "./components/Api/reduxReducer";
import home from "./components/Home/reduxReducer";


// Reducer List
const appReducers = combineReducers({
  api,
  home
})

export default appReducers;
