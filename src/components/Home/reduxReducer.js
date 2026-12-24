/* Redux Reducer */

// Initial State
const initialState = {
  stationInput: '',
  selectedId: null,
  stations: null,
  error: ''
}

// Reducer
export default (prevState = initialState, { type, payload }) => {
  switch (type) {
    case "setStations":
      return { ...prevState, stations: payload }
    case "setStationInput":
      return { ...prevState, stationInput: payload, selectedId: null, error: '' }
    case "selectStation":
      return { ...prevState, stationInput: payload.label, selectedId: payload.id, error: '' }
    case "setError":
      return { ...prevState, error: payload }
    default:
      return prevState
  }
}
