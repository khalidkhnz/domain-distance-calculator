function toRad(value: number) {
  return (value * Math.PI) / 180;
}

interface LatLong {
    lat?: number;
    long?: number;
}


// Found this expression on Internet
export function findApproximateDistance(location1: LatLong, location2: LatLong) {
  if(!location1.lat || !location1.long || !location2.lat || !location2.long) return
  const R = 6371; 

  const dLat = toRad(location2.lat - location1.lat);
  const dLon = toRad(location2.long - location1.long);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(location1.lat)) *
      Math.cos(toRad(location2.lat)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

