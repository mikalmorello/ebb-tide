// NOAA CO-OPS API
const API = 'https://api.tidesandcurrents.noaa.gov';
const DAY = 86400000;
const HOUR = 3600000;
const TIMEOUT = 15000;

// NOAA did not answer, as opposed to answering that it has no such data
export class Unreachable extends Error {}

async function getJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT) }).catch((error) => {
    throw new Unreachable(error.message);
  });
  if (response.status >= 500) throw new Unreachable(`NOAA is down (${response.status})`);
  const json = await response.json().catch(() => ({}));
  if (!response.ok || json.error) {
    throw new Error(json.error ? json.error.message.trim() : `NOAA request failed (${response.status})`);
  }
  return json;
}

// NOAA times look like "2026-12-24 10:37" and carry no zone
export const parseTime = (t) => Date.parse(`${t.replace(' ', 'T')}Z`);
export const formatTime = (ms) => new Date(ms).toISOString().slice(0, 16).replace('T', ' ');

// Every station that has tide predictions
export async function fetchStations() {
  const json = await getJson(`${API}/mdapi/prod/webapi/stations.json?type=tidepredictions&units=english`);
  return json.stations;
}

export async function fetchStation(id) {
  try {
    const json = await getJson(`${API}/mdapi/prod/webapi/stations/${encodeURIComponent(id)}.json`);
    return json.stations[0];
  } catch (error) {
    // Browsers can't read NOAA's "no such station" reply, so check whether NOAA answers at all
    if (error instanceof Unreachable) {
      const stations = await fetchStations();
      if (!stations.some((station) => station.id === id)) throw new Error(`No station ${id}`);
    }
    throw error;
  }
}

// Pair each GMT prediction with the same one in station time
export function mergePredictions(gmt, local, timezoneCorrection) {
  return gmt.reduce((events, tide) => {
    const time = parseTime(tide.t);
    const drift = (other) => Math.abs(parseTime(other.t) - time - timezoneCorrection * HOUR);
    const match = local
      .filter((other) => other.type === tide.type && other.v === tide.v)
      .sort((a, b) => drift(a) - drift(b))[0];
    if (match && drift(match) <= 2 * HOUR) {
      events.push({ time, local: match.t, type: tide.type, height: Number(tide.v) });
    }
    return events;
  }, []);
}

// High / low tides for the days around now
export async function fetchTides(station, now = Date.now()) {
  const date = (ms) => new Date(ms).toISOString().slice(0, 10).replace(/-/g, '');
  const url = (timeZone) => `${API}/api/prod/datagetter?product=predictions&application=ebbtide&begin_date=${date(now - 2 * DAY)}&end_date=${date(now + 2 * DAY)}&datum=MLLW&station=${encodeURIComponent(station.id)}&time_zone=${timeZone}&units=english&interval=hilo&format=json`;
  const [gmt, local] = await Promise.all([getJson(url('gmt')), getJson(url('lst_ldt'))]);
  return mergePredictions(gmt.predictions, local.predictions, station.timezonecorr);
}
