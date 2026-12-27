import React from "react";
import { useSelector } from "react-redux";
import moment from "moment";
import { tideState } from "../../lib/tides";
import TideDirectionIcon from '../../svg/TideDirectionIcon';
import "./wave.scss";
import "./tooltip.scss";


// WAVE
function Wave(){
  
  // Redux State
  const events = useSelector(appState => appState.api.events),
        now = useSelector(appState => appState.api.now),
        isLoading = useSelector(appState => appState.api.isLoading);

  const tide = isLoading ? null : tideState(events, now);
  if (!tide) {
    return null
  }
  const { next: nextTide, percentage, stationNow } = tide;
  const tideHeight = nextTide.height.toFixed(2),
        direction = nextTide.type === 'H' ? 'high' : 'low';

	// Wave View
  return(
    <section className="wave">
      <div className="wave__header">
        <div className="wave__header-tide">
          <div className={`wave__tide-direction ${direction}`}>
            <TideDirectionIcon />
          </div>
          <div className="wave__tide-height">
            {tideHeight}
          </div>
          <span className="wave__header-unit">ft</span>
        </div>
        <div className="wave__header-label">
          High
        </div>
      </div>
      <div className="wave__container">
        <div className={`percentage percentage-${percentage}`}>
					<div className={`tooltip tooltip-${percentage}`}>
						<span className="tooltip__text">
							<span className="tooltip__time">{moment(stationNow).format("h:mm")}</span>
							<span className="tooltip__period">{moment(stationNow).format("a")}</span>
						</span>
					</div>
				</div>
      </div>
      <div className="wave__footer">
        Low
      </div>
    </section>
  )

}

export default Wave;