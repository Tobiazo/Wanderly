export const allDestinations = [
  { name: 'Oslo', lat: 59.9139, lng: 10.7522, size: 1.5, color: 'yellow' },
  { name: 'Tokyo', lat: 35.652832, lng: 139.839478, size: 1.5, color: 'red' },
  {
    name: 'New York',
    lat: 40.712776,
    lng: -74.005974,
    size: 1.5,
    color: 'blue',
  },
  { name: 'Sydney', lat: -33.8688, lng: 151.2093, size: 1.5, color: 'green' },
  { name: 'Paris', lat: 48.8566, lng: 2.3522, size: 1.5, color: 'purple' },
  { name: 'Cairo', lat: 30.0444, lng: 31.2357, size: 1.5, color: 'orange' },
  { name: 'Beijing', lat: 39.9042, lng: 116.4074, size: 1.5, color: 'pink' },
];

export const visitedDestinations = [
  { name: 'Oslo', lat: 59.9139, lng: 10.7522, size: 1.5, color: 'yellow' },
  { name: 'Paris', lat: 48.8566, lng: 2.3522, size: 1.5, color: 'purple' },
  { name: 'Cairo', lat: 30.0444, lng: 31.2357, size: 1.5, color: 'orange' },
  { name: 'Beijing', lat: 39.9042, lng: 116.4074, size: 1.5, color: 'pink' },
];

export const haversineDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const R = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};
