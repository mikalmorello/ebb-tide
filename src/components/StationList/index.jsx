import React from "react";
import { useDispatch } from "react-redux";
import { stationLabel } from "../../lib/search";


// STATION LIST
function StationList({ station }) {

  const dispatch = useDispatch();
  const label = stationLabel(station).toLowerCase();

  // Station View
  return (
    <div
      className="autocomplete__item"
      onClick={() => dispatch({ type: "selectStation", payload: { id: station.id, label } })}
    >
      {label}
    </div>
  );

}

export default StationList;
