// Stations whose name or state contains every typed word
export function searchStations(input, stations, limit = 50) {
  const words = (input || '').toLowerCase().split(/[\s,]+/).filter(Boolean);
  if (!words.length) return [];
  return stations
    .filter((station) => {
      const label = stationLabel(station).toLowerCase();
      return station.id.toLowerCase() === words.join(' ') || words.every((word) => label.includes(word));
    })
    .slice(0, limit);
}

export function stationLabel(station) {
  return station.state ? `${station.name}, ${station.state}` : station.name;
}
