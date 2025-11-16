import React, { useEffect, useRef } from 'react';

declare var L: any;

const Map: React.FC = () => {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<any>(null);

    useEffect(() => {
        if (mapContainerRef.current && !mapInstanceRef.current && typeof L !== 'undefined') {
            // Center map on Lagos, Nigeria
            mapInstanceRef.current = L.map(mapContainerRef.current).setView([6.5244, 3.3792], 10);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(mapInstanceRef.current);

            const taxiIcon = L.icon({
                iconUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAiIGhlaWdodD0iMzAiIHZpZXdCb3g9IjAgMCA1MCAzMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTUuNSAxOUMyLjQ2MjQzIDE5IDAgMTYuNTM3NiAwIDEzLjVDMCAxMC40NjI0IDIuNDYyNDMgOCA1LjUgOEg0NC41QzQ3LjUzNzYgOCA1MCAxMC40NjI0IDUwIDEzLjVDNTAgMTYuNTM3NiA0Ny41Mzc2IDE5IDQ0LjUgMTlIMzlMMzYuNSAyNEgxMy41TDExIDE5SDUuNVoiIGZpbGw9IiNGRkMxMDciLz4KPHBhdGggZD0iTTEyIDExQzEyIDkuODk1NDMgMTIuODk1NCA5IDE0IDlIMzZDMTcuMTA0NiA5IDM4IDkuODk1NDMgMzggMTFWMTlIMTJWMTEiIGZpbGw9IiMxMTExMTEiLz4KPGNpcmNsZSBjeD0iMTAiIGN5PSIyMiIgcj0iNCIgZmlsbD0iYmxhY2siIHN0cm9rZT0iI0ZGQzEwNyIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KPGNpcmNsZSBjeD0iNDAiIGN5PSIyMiIgcj0iNCIgZmlsbD0iYmxhY2siIHN0cm9rZT0iI0ZGQzEwNyIgc3Ryb2tlLXdpZHRoPSIxLjUiLz4KPC9zdmc+Cg==',
                iconSize: [38, 23],
                iconAnchor: [19, 23],
                popupAnchor: [0, -23]
            });
            
            // Lagos-specific cab locations
            const cabs = [
                { lat: 6.5244, lng: 3.3792, name: "Cab Ikeja" },
                { lat: 6.4550, lng: 3.3841, name: "Cab Victoria Island" },
                { lat: 6.6018, lng: 3.3515, name: "Cab Agege" },
                { lat: 6.4350, lng: 3.4487, name: "Cab Lekki" },
                { lat: 6.4698, lng: 3.5852, name: "Cab Ajah" },
            ];

            cabs.forEach(cab => {
                L.marker([cab.lat, cab.lng], { icon: taxiIcon }).addTo(mapInstanceRef.current)
                    .bindPopup(`<b>${cab.name}</b><br>Available for booking.`);
            });

            // Handle map resize
            setTimeout(() => {
                mapInstanceRef.current?.invalidateSize();
            }, 100);
        }

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, []);

    return <div ref={mapContainerRef} className="leaflet-container w-full h-full rounded-lg" />;
};

export default Map;