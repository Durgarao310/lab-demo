import { memo, useEffect } from "react"
import {
  CircleMarker,
  MapContainer,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet"
import type { GeoPoint } from "@/types/shared"
import { DEFAULT_MAP_CENTER, DEFAULT_MAP_ZOOM } from "./constants"
import "leaflet/dist/leaflet.css"

type MapClickHandlerProps = {
  disabled?: boolean
  onPick: (point: GeoPoint) => void
}

function MapClickHandler({ disabled, onPick }: MapClickHandlerProps) {
  useMapEvents({
    click(event) {
      if (disabled) {
        return
      }

      onPick({ lat: event.latlng.lat, lng: event.latlng.lng })
    },
  })

  return null
}

type MapRecenterProps = {
  center: GeoPoint
  zoom?: number
}

function MapRecenter({ center, zoom }: MapRecenterProps) {
  const map = useMap()

  useEffect(() => {
    map.setView([center.lat, center.lng], zoom ?? map.getZoom())
  }, [center.lat, center.lng, map, zoom])

  return null
}

export type MapMarker = GeoPoint & {
  color?: string
  label?: string
}

export type MapPickerProps = {
  center?: GeoPoint
  zoom?: number
  markers?: MapMarker[]
  disabled?: boolean
  heightClassName?: string
  onPick: (point: GeoPoint) => void
}

export const MapPicker = memo(function MapPicker({
  center = DEFAULT_MAP_CENTER,
  zoom = DEFAULT_MAP_ZOOM,
  markers = [],
  disabled = false,
  heightClassName = "h-72",
  onPick,
}: MapPickerProps) {
  return (
    <div
      className={`overflow-hidden rounded-lg border ${heightClassName} [&_.leaflet-container]:h-full [&_.leaflet-container]:w-full`}
    >
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapRecenter center={center} zoom={zoom} />
        <MapClickHandler disabled={disabled} onPick={onPick} />
        {markers.map((marker, index) => (
          <CircleMarker
            key={`${marker.lat}-${marker.lng}-${index}`}
            center={[marker.lat, marker.lng]}
            radius={8}
            pathOptions={{
              color: marker.color ?? "#2563eb",
              fillColor: marker.color ?? "#2563eb",
              fillOpacity: 0.85,
              weight: 2,
            }}
          />
        ))}
      </MapContainer>
    </div>
  )
})
