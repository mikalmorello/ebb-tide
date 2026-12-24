import React from "react";
import { useDispatch } from "react-redux";
import { fetchStation, fetchTides } from "../../lib/noaa";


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
        const stationName = station.state ? `${station.name}, ${station.state}` : station.name;
        if (!cancelled) dispatch({ type: "loaded", payload: { events, stationName } });
      } catch (error) {
        console.error(error);
        if (!cancelled) dispatch({ type: "failed" });
      }
    })();
    return () => { cancelled = true; };
  }, [stationId, today, dispatch]);

  return null;
}

export default Api;
