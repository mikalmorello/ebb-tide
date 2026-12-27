import React from "react";
import { useSelector} from "react-redux";
import moment from "moment";
import { tideState } from "../../lib/tides";
import Loader from "../Loader";
import SampleNote from "../SampleNote";
import "./current.scss";


// Format tide type name
function formatTideType(tideType) {
	if(tideType === 'L') {
		tideType = 'Low Tide';
	} else if (tideType === 'H'){
		tideType = 'High Tide';
	}
	return tideType;
}

// CURRENT
function Current(){
  
  //Redux State
  const events = useSelector(appState => appState.api.events),
        now = useSelector(appState => appState.api.now),
        stationName = useSelector(appState => appState.api.stationName),
        isSample = useSelector(appState => appState.api.isSample),
        isLoading = useSelector(appState => appState.api.isLoading);

  // Check if data is loading
  if (isLoading) {
    return <Loader />
  }

  // Check if station data is missing
  const tide = tideState(events, now);
  if (!tide) {
    return <div>Station does not have data, please try another location</div>
  }
  const nextTide = tide.next;

	// Current View
  return(
    <section className="current">
      <div className="current__container">
        <div className="current__date">
          {moment(nextTide.local).format("dddd, MMMM D")}
        </div>
        <div className="current__tide">
          {formatTideType(nextTide.type)}
        </div>
        <div className="current__time-container">
          <span className="current__time-pre">at</span>
          <time className="current__time">
            {moment(nextTide.local).format("h:mm")}
          </time>
          <span className="current__time-post">
            {moment(nextTide.local).format("a")}
          </span>
        </div>
        <div className="current__location">
          {stationName}
        </div>
        {isSample && <SampleNote text="These are not real tide times." />}
      </div> 
    </section>
  )
  
}

export default Current;