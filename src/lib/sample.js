// Made-up data in NOAA's shape, shown with a label when NOAA cannot be reached
const TIDE_GAP = 372.5 * 60000; // Average time from high to low tide

export const sampleStations = [
  { id: '8443970', name: 'Boston', state: 'MA', zone: 'America/New_York' },
  { id: '8518750', name: 'The Battery', state: 'NY', zone: 'America/New_York' },
  { id: '8723214', name: 'Virginia Key', state: 'FL', zone: 'America/New_York' },
  { id: '9414290', name: 'San Francisco (Golden Gate)', state: 'CA', zone: 'America/Los_Angeles' },
  { id: '9447130', name: 'Seattle', state: 'WA', zone: 'America/Los_Angeles' },
  { id: '1612340', name: 'Honolulu', state: 'HI', zone: 'Pacific/Honolulu' },
];

// "2026-12-24 10:37" on the clock of a time zone (the visitor's own if undefined)
function localTime(ms, zone) {
  return new Date(ms).toLocaleString('sv-SE', { timeZone: zone, dateStyle: 'short', timeStyle: 'short' });
}

// Evenly spaced high and low tides for the days around now
export function sampleTides(zone, now = Date.now()) {
  const first = Math.floor(now / TIDE_GAP) - 8;
  return Array.from({ length: 16 }, (_, i) => {
    const time = Math.round(((first + i) * TIDE_GAP) / 60000) * 60000;
    const isHigh = (first + i) % 2 === 0;
    return { time, local: localTime(time, zone), type: isHigh ? 'H' : 'L', height: isHigh ? 5.2 : 0.4 };
  });
}
