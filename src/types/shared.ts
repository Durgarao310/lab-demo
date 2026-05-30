export type AreaUnit = "sqft" | "sqm" | "acre" | "hectare"

export type BorderDirection = "north" | "south" | "east" | "west"

export interface ContactPerson {
  name: string
  mobileNumber: string
  alternateMobileNumber?: string
  email?: string
  designation?: string
}

export interface AreaDimensions {
  totalAreaSqFt?: number
  totalAreaSqM?: number
  length?: number
  width?: number
  height?: number
  unit?: AreaUnit
}

export interface BorderSide {
  direction: BorderDirection
  description: string
}

export interface GeoPoint {
  lat: number
  lng: number
}

export interface Landmark {
  name: string
  description?: string
  location?: GeoPoint
}
