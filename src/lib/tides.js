// Previous and next tide, and how full the water is between them
export function tideState(events, now) {
  const index = events.findIndex((event) => event.time > now);
  if (index < 1) return null;
  const previous = events[index - 1];
  const next = events[index];
  const progress = (now - previous.time) / (next.time - previous.time);
  const percentage = Math.round((next.type === 'H' ? progress : 1 - progress) * 100);
  // The clock at the station, taken from the next tide's offset
  const offset = Date.parse(`${next.local.replace(' ', 'T')}Z`) - next.time;
  const stationNow = new Date(now + offset).toISOString().slice(0, 16).replace('T', ' ');
  return { previous, next, percentage, stationNow };
}
