import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "../Home";
import Tide from "../Tide";
import "./app.scss";


// APP
function App() {
	
	// App View
  return(
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tide" element={<Navigate to="/" replace />} />
        <Route path="/tide/:slug" element={<Tide />} />
      </Routes>
    </Router>
  )
	
}

export default App; 
