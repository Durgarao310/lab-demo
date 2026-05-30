import type { GeoPoint } from "@/types/shared"

export function formatGeoCoordinates(location: GeoPoint): string {
  const latDirection = location.lat >= 0 ? "N" : "S"
  const lngDirection = location.lng >= 0 ? "E" : "W"

  return `${Math.abs(location.lat).toFixed(4)}° ${latDirection}, ${Math.abs(location.lng).toFixed(4)}° ${lngDirection}`
}

export function getGoogleMapsUrl(location: GeoPoint): string {
  return `https://www.google.com/maps?q=${location.lat},${location.lng}`
}
