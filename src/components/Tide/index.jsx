import React from "react";
import Api from "../Api";
import Header from "../Header";
import Current from "../Current";
import Wave from "../Wave";
import './tide.scss';


// TIDE
function Tide({ match }) {

  // Tide View
  return (
    <div className="tide">
      <Header />
      <main className="main">
        <Api stationId={match.params.slug} />
        <Current />
        <Wave />
      </main>
    </div>
  )

}

export default Tide;
