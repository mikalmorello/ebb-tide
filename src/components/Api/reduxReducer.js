/* Redux Reducer */

// Initial State
const initialState = {
  isLoading: true,
  events: [],
  stationName: '',
  now: Date.now()
}

// Reducer
export default (prevState = initialState, { type, payload }) => {
  switch (type) {
    case "loading":
      return { ...prevState, isLoading: true, events: [], stationName: '' }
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
