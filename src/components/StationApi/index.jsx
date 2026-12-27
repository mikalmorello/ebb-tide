import React from "react";
import StationList from '../StationList';
import { useSelector, useDispatch } from "react-redux";
import { fetchStations } from "../../lib/noaa";
import { sampleStations } from "../../lib/sample";
import { searchStations } from "../../lib/search";


// STATION API
function StationApi() {

  const dispatch = useDispatch();

  // Redux State
  const stationInput = useSelector(appState => appState.home.stationInput),
        selectedId = useSelector(appState => appState.home.selectedId),
        stations = useSelector(appState => appState.home.stations);

  // Get Station list from Api
  React.useEffect(() => {
    if (stations) return;
    (async () => {
      try {
        dispatch({ type: "setStations", payload: await fetchStations() });
      } catch (error) {
        console.error(error);
        dispatch({ type: "setSampleStations", payload: sampleStations });
      }
    })();
  }, [stations, dispatch]);

  // Close the list once a station is picked
  if (!stations || selectedId) {
    return null;
  }

  // Station List View
  return (
    <div className="autocomplete__items">
      {searchStations(stationInput, stations).map(station => (
        <StationList key={station.id} station={station} />
      ))}
    </div>
  );
}

export default StationApi;
