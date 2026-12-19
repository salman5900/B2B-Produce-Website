import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';

const AL_AWEER_COORDS: [number, number] = [25.177599, 55.3901215];

export function InteractiveAlAweerMap() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: AL_AWEER_COORDS,
      zoom: 16,
      minZoom: 12,
      maxZoom: 19,
      zoomControl: false,
      dragging: true,
      touchZoom: true,
      scrollWheelZoom: true,
      doubleClickZoom: true,
      attributionControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const pinIcon = L.divIcon({
      className: 'kn-map-pin',
      html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
        <div style="background:#457A4C;color:#fff;font-family:Figtree,sans-serif;font-weight:700;font-size:11px;padding:4px 10px;border-radius:999px;white-space:nowrap;box-shadow:0 6px 16px rgba(22,48,27,0.28);border:2px solid #fff;">Shop 158 · Block 4</div>
        <div style="width:14px;height:14px;background:#457A4C;border:3px solid #fff;border-radius:999px;margin-top:4px;box-shadow:0 3px 8px rgba(0,0,0,0.3);"></div>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    L.marker(AL_AWEER_COORDS, { icon: pinIcon }).addTo(map);

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 260);

    return () => {
      window.clearTimeout(timer);
      map.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-full w-full touch-none select-none"
      aria-label="Interactive pan and zoom map of Shop No. 158, Block No. 4, Al Aweer Central Market, Dubai"
    />
  );
}
