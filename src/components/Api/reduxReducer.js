/* Redux Reducer */

// Initial State
const initialState = {
  isLoading: true,
  events: [],
  stationName: '',
  isSample: false,
  now: Date.now()
}

// Reducer
export default (prevState = initialState, { type, payload }) => {
  switch (type) {
    case "loading":
      return { ...prevState, isLoading: true, events: [], stationName: '', isSample: false }
    case "loaded":
      return { ...prevState, ...payload, isLoading: false }
    case "failed":
      return { ...prevState, isLoading: false }
    case "setNow":
      return { ...prevState, now: payload }
    default:
      return prevState
  }
}
