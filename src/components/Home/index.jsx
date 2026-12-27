import React from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../Footer";
import { useSelector, useDispatch } from "react-redux";
import EbbtideWordmark from '../../svg/EbbtideWordmark';
import EbbtideLogo from '../../svg/EbbtideLogo';
import SearchIcon from '../../svg/SearchIcon';
import SampleNote from '../SampleNote';
import StationApi from '../StationApi';
import { searchStations, stationLabel } from '../../lib/search';
import "./homepage.scss";
import "./waves.scss";
import "./form.scss";


// HOME
function Home(){

  const navigate = useNavigate();

  // Redux function
  const dispatchRedux = useDispatch();

  // Redux State
  const stationInput = useSelector(appState => appState.home.stationInput),
        selectedId = useSelector(appState => appState.home.selectedId),
        stations = useSelector(appState => appState.home.stations),
        isSample = useSelector(appState => appState.home.isSample),
        error = useSelector(appState => appState.home.error);

  // Handle Form Change
  const handleChange = e => {
    dispatchRedux({ type: "setStationInput", payload: e.target.value.toLowerCase() });
  };

  // Handle Form Submit: the picked station, an exact name or id, or the only match
  const handleSubmit = e => {
    e.preventDefault();
    if (!stations) return;
    const matches = searchStations(stationInput, stations, Infinity);
    const exact = matches.find(station => stationLabel(station).toLowerCase() === stationInput.trim());
    const id = selectedId || (exact && exact.id) || (matches.length === 1 && matches[0].id);
    if (id) {
      navigate(`/tide/${id}`);
    } else {
      dispatchRedux({ type: "setError", payload: matches.length || !stationInput.trim() ? "Pick a station from the list" : "No stations match that search" });
    }
  };

	// Homepage View
  return (
    <div className="homepage">
      <header className="branding">
        <EbbtideLogo />
        <h1><EbbtideWordmark /></h1>
      </header>
      <main className="main">
        <section>
          <form className="station-form" onSubmit={handleSubmit} >
            <div className="autocomplete">
              <input
                className="station-form__input"
                onChange={handleChange}
                placeholder='tide location...'
                value={stationInput}
                type="text"
              />
              <button
                className="station-form__button"
                id="button"
                type="submit"
              >
                <SearchIcon />
              </button>
							{error && <div className="station-form__error">{error}</div>}
    					<StationApi />
            </div>
          </form>
          {isSample && <SampleNote text={`Try ${stations.map(station => station.name).join(', ')}.`} />}
          <div className="waves"></div>
          <div className="waves"></div>
          <div className="waves"></div>
        </section>
      </main>
      <Footer />
    </div>
  )
	
}

export default Home;