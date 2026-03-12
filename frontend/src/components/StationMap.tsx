"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Station } from "@/app/page";

// ---------------------------------------------------------------------------
// Explicit icon instances (avoids L.Icon.Default prototype issues in v5)
// ---------------------------------------------------------------------------
const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const selectedIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
interface Props {
  stations: Station[];
  selectedStation: string | null;
  onSelect: (stationId: string) => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function StationMap({
  stations,
  selectedStation,
  onSelect,
}: Props) {
  // Default centre roughly over southern Vietnam / Mekong Delta
  const centre: [number, number] =
    stations.length > 0
      ? [stations[0].latitude, stations[0].longitude]
      : [10.4, 106.6];

  return (
    <MapContainer
      center={centre}
      zoom={9}
      scrollWheelZoom={true}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {stations.map((s) => (
        <Marker
          key={s.station_id}
          position={[s.latitude, s.longitude]}
          icon={s.station_id === selectedStation ? selectedIcon : defaultIcon}
          eventHandlers={{
            click: () => onSelect(s.station_id),
          }}
        >
          <Popup>
            <strong>{s.station_id}</strong>
            <br />
            Vĩ độ: {s.latitude.toFixed(4)}, Kinh độ: {s.longitude.toFixed(4)}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
