function compactDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) throw new Error(`Invalid ISO date: ${isoDate}`);
  return `${year.slice(2)}${month}${day}`;
}

export function buildSkyscannerSearchUrl(
  origin: string,
  destination: string,
  departure: string,
  returnDate: string,
  adults = 2
): string {
  const outbound = compactDate(departure);
  const inbound = compactDate(returnDate);
  return `https://www.skyscanner.com/transport/flights/${origin.toLowerCase()}/${destination.toLowerCase()}/${outbound}/${inbound}/?adultsv2=${adults}&cabinclass=economy&rtn=1`;
}

export function buildGoogleFlightsUrl(
  origin: string,
  destination: string,
  departure: string,
  returnDate: string
): string {
  const query = `Flights from ${origin} to ${destination} ${departure} returning ${returnDate}`;
  return `https://www.google.com/travel/flights?q=${encodeURIComponent(query)}`;
}
