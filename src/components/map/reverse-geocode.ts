import type { GeoPoint } from "@/types/shared"

type NominatimResponse = {
  display_name?: string
}

export async function reverseGeocode(point: GeoPoint): Promise<string> {
  const params = new URLSearchParams({
    format: "json",
    lat: String(point.lat),
    lon: String(point.lng),
    zoom: "18",
    addressdetails: "1",
  })

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?${params.toString()}`,
      {
        headers: {
          Accept: "application/json",
          "Accept-Language": "en",
        },
      },
    )

    if (!response.ok) {
      throw new Error("Reverse geocode failed")
    }

    const data = (await response.json()) as NominatimResponse
    return (
      data.display_name ??
      `${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}`
    )
  } catch {
    return `${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}`
  }
}

export function formatGeoPoint(point: GeoPoint): string {
  return `${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}`
}
