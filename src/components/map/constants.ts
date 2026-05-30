import type { GeoPoint } from "@/types/shared"

/** Default map center — Amaravati region */
export const DEFAULT_MAP_CENTER: GeoPoint = {
  lat: 16.5062,
  lng: 80.648,
}

export const DEFAULT_MAP_ZOOM = 13

export const BORDER_DIRECTIONS = [
  "north",
  "south",
  "east",
  "west",
] as const

export type BorderDirectionKey = (typeof BORDER_DIRECTIONS)[number]

export const BORDER_DIRECTION_LABELS: Record<BorderDirectionKey, string> = {
  north: "North",
  south: "South",
  east: "East",
  west: "West",
}

export const BORDER_DIRECTION_COLORS: Record<BorderDirectionKey, string> = {
  north: "#2563eb",
  south: "#16a34a",
  east: "#ea580c",
  west: "#9333ea",
}

export type BorderPickPoints = Partial<Record<BorderDirectionKey, GeoPoint>>
