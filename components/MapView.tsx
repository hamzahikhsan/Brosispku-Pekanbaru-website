"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Link } from "@/i18n/navigation";

export interface MapMarker {
  id: string;
  lat: number;
  lng: number;
  title: string;
  href: string;
  badgeLabel?: string;
}

const markerIcon = L.divIcon({
  className: "",
  html: `<div style="background:#533AFD;width:14px;height:14px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,0.35)"></div>`,
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

function FitBounds({ markers }: { markers: MapMarker[] }) {
  const map = useMap();
  useEffect(() => {
    if (markers.length === 0) return;
    if (markers.length === 1) {
      map.setView([markers[0].lat, markers[0].lng], 14);
      return;
    }
    const bounds = L.latLngBounds(markers.map((m) => [m.lat, m.lng]));
    map.fitBounds(bounds, { padding: [32, 32] });
  }, [markers, map]);
  return null;
}

export default function MapView({
  markers,
  center = [0.5071, 101.4478],
  zoom = 12,
  height = "500px",
}: {
  markers: MapMarker[];
  center?: [number, number];
  zoom?: number;
  height?: string;
}) {
  return (
    <div style={{ height }} className="overflow-hidden rounded-card border border-line">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom style={{ height: "100%", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitBounds markers={markers} />
        {markers.map((m) => (
          <Marker key={m.id} position={[m.lat, m.lng]} icon={markerIcon}>
            <Popup>
              <div className="flex flex-col gap-1">
                {m.badgeLabel && <span className="text-[11px] font-semibold uppercase text-brand-500">{m.badgeLabel}</span>}
                <Link href={m.href} className="font-medium text-ink-900 hover:text-brand-500 hover:underline">
                  {m.title}
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
