import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

export const FoodMap = ({ donations = [], selectedDonation, onSelectDonation, center = [26.4499, 80.3319], zoom = 12 }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersGroupRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Initialize map if not already created
    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current).setView(center, zoom);

      // OpenStreetMap free tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);

      markersGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    }

    return () => {
      // Don't necessarily destroy on every render, cleanup handled on unmount
    };
  }, []);

  // Update markers when donations list changes
  useEffect(() => {
    if (!mapInstanceRef.current || !markersGroupRef.current) return;

    markersGroupRef.current.clearLayers();

    const bounds = L.latLngBounds([]);

    donations.forEach((donation) => {
      const coords = donation.pickupLocation?.coordinates;
      if (!coords || coords.length !== 2) return;

      // Note: GeoJSON stores [lng, lat], Leaflet takes [lat, lng]
      const [lng, lat] = coords;
      const latLng = [lat, lng];
      bounds.extend(latLng);

      const isAvailable = donation.status === 'AVAILABLE';
      const isClaimed = donation.status === 'CLAIMED';
      const isPickedUp = donation.status === 'PICKED_UP';

      let bgClass = 'bg-emerald-600';
      if (isClaimed) bgClass = 'bg-amber-500';
      else if (isPickedUp) bgClass = 'bg-blue-600';
      else if (donation.status === 'DISTRIBUTED') bgClass = 'bg-purple-600';

      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="w-8 h-8 rounded-full ${bgClass} text-white shadow-lg flex items-center justify-center font-bold text-xs ring-4 ring-white hover:scale-110 transition-transform">
              ${donation.quantity.amount}
            </div>
            ${isAvailable ? '<span class="absolute -top-1 -right-1 flex h-3 w-3"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span></span>' : ''}
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker(latLng, { icon: customIcon });

      const popupHtml = `
        <div style="font-family: sans-serif; min-width: 200px;">
          <div style="font-size: 11px; font-weight: bold; text-transform: uppercase; color: #059669;">
            ${donation.status}
          </div>
          <div style="font-weight: 600; font-size: 14px; margin: 4px 0; color: #1e293b;">
            ${donation.title}
          </div>
          <div style="font-size: 12px; color: #475569; margin-bottom: 6px;">
            <strong>Quantity:</strong> ${donation.quantity.amount} ${donation.quantity.unit} (${donation.dietaryType.toUpperCase()})
          </div>
          <div style="font-size: 11px; color: #64748b; margin-bottom: 8px;">
            📍 ${donation.pickupLocation?.address || 'Pickup location'}
          </div>
          <div style="font-size: 11px; color: #dc2626; font-weight: 500;">
            ⏳ Must pickup by: ${new Date(donation.pickupDeadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      marker.on('click', () => {
        if (onSelectDonation) onSelectDonation(donation);
      });

      markersGroupRef.current.addLayer(marker);
    });

    if (donations.length > 0 && bounds.isValid()) {
      mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 14 });
    }
  }, [donations]);

  // Center on selected donation
  useEffect(() => {
    if (selectedDonation?.pickupLocation?.coordinates && mapInstanceRef.current) {
      const [lng, lat] = selectedDonation.pickupLocation.coordinates;
      mapInstanceRef.current.setView([lat, lng], 14, { animate: true });
    }
  }, [selectedDonation]);

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-inner border border-slate-200">
      <div ref={mapContainerRef} className="w-full h-full" />
    </div>
  );
};
