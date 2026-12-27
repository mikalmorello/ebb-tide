import React from "react";
import { useParams } from "react-router-dom";
import Api from "../Api";
import Header from "../Header";
import Current from "../Current";
import Wave from "../Wave";
import './tide.scss';


// TIDE
function Tide() {

  const { slug } = useParams();

  // Tide View
  return (
    <div className="tide">
      <Header />
      <main className="main">
        <Api stationId={slug} />
        <Current />
        <Wave />
      </main>
    </div>
  )

}

export default Tide;
