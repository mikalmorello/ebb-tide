import React from "react";
import { BrowserRouter as Router, Route, Redirect } from "react-router-dom";
import Home from "../Home";
import Tide from "../Tide";
import "./app.scss";


// APP
function App() {
	
	// App View
  return(
    <Router basename={import.meta.env.BASE_URL}>
      <Route exact path="/" component={Home} />
      <Route exact path="/tide" render={() => <Redirect to="/" />} />
      <Route exact path="/tide/:slug" component={Tide} />
    </Router>
  )
	
}

export default App; 
