import React from "react";
import { useDispatch } from "react-redux";
import { fetchStation, fetchTides, Unreachable } from "../../lib/noaa";
import { sampleStations, sampleTides } from "../../lib/sample";
import { stationLabel } from "../../lib/search";


// API CALLS
function Api({ stationId }) {

  const dispatch = useDispatch();
  const [today, setToday] = React.useState(() => new Date().toDateString());

  // Keep the clock moving, and reload when the day changes
  React.useEffect(() => {
    const tick = () => {
      dispatch({ type: "setNow", payload: Date.now() });
      setToday(new Date().toDateString());
    };
    tick();
    const timer = window.setInterval(tick, 15000);
    return () => window.clearInterval(timer);
  }, [dispatch]);

  // Call the station and High / Low tide APIs
  React.useEffect(() => {
    let cancelled = false;
    dispatch({ type: "loading" });
    (async () => {
      try {
        const station = await fetchStation(stationId);
        const events = await fetchTides(station);
        if (!cancelled) dispatch({ type: "loaded", payload: { events, stationName: stationLabel(station) } });
      } catch (error) {
        console.error(error);
        if (cancelled) return;
        if (!(error instanceof Unreachable)) {
          dispatch({ type: "failed" });
          return;
        }
        const station = sampleStations.find(({ id }) => id === stationId) || { name: "Sample station" };
        dispatch({ type: "loaded", payload: { events: sampleTides(station.zone), stationName: stationLabel(station), isSample: true } });
      }
    })();
    return () => { cancelled = true; };
  }, [stationId, today, dispatch]);

  return null;
}

export default Api;
