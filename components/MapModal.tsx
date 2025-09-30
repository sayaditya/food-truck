import React, { useEffect, useRef } from 'react';

// Make leaflet available globally
declare const L: any;

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const XMarkIcon: React.FC<{ className?: string }> = ({ className }) => (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>);

// Default location if geolocation fails or is denied.
const DEFAULT_CENTER: [number, number] = [18.9220, 72.8347]; // Mumbai, India

export const MapModal: React.FC<MapModalProps> = ({ isOpen, onClose }) => {
    const mapRef = useRef<any>(null);
    const mapInitialized = useRef(false);
    const watchId = useRef<number | null>(null);
    
    useEffect(() => {
        if (isOpen && !mapInitialized.current) {
            // Need a slight delay for the modal CSS to render, otherwise map tiles can be misplaced
            setTimeout(() => {
                try {
                    const map = L.map('map').setView(DEFAULT_CENTER, 13); // Start with a wider view
                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    }).addTo(map);

                    const truckIconSvg = `
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="48" height="48">
                          <path fill="#F9A825" d="M58 46H6c-2.2 0-4-1.8-4-4V22c0-2.2 1.8-4 4-4h4l10-10h20l10 10h4c2.2 0 4 1.8 4 4v20c0 2.2-1.8 4-4 4z"/>
                          <path fill="#212121" d="M12 50c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6zm40 0c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6-2.7-6-6-6z"/>
                          <path fill="#FFF" d="M12 58c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm40 0c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
                          <path fill="#FFC107" d="M54 18H10c-2.2 0-4 1.8-4 4v16h52V22c0-2.2-1.8-4-4-4z"/>
                          <path fill="#E65100" d="M40 8l-6 6h-8l-6-6h20z"/>
                          <g fill="#CFD8DC"><path d="M54 26h-4v-4h4v4zm-8 0h-4v-4h4v4zm-8 0h-4v-4h4v4z"/><circle cx="14" cy="24" r="2"/><circle cx="50" cy="24" r="2"/></g>
                          <path fill="#E65100" d="M6 38h52v2H6z"/>
                        </svg>`;

                    const truckIcon = L.divIcon({
                        html: truckIconSvg,
                        className: 'dummy-class-to-prevent-default-styling',
                        iconSize: [48, 48],
                        iconAnchor: [24, 46],
                    });

                    let truckMarker: any = null;
                    
                    if (navigator.geolocation) {
                        watchId.current = navigator.geolocation.watchPosition(
                            (position) => {
                                const userLatLng: [number, number] = [position.coords.latitude, position.coords.longitude];
                                
                                if (!truckMarker) {
                                    // First time getting location, create the marker and center the map
                                    truckMarker = L.marker(userLatLng, { icon: truckIcon }).addTo(map);
                                    truckMarker.bindPopup("<b>Your food truck's live location!</b>").openPopup();
                                    map.setView(userLatLng, 16); // Zoom in on the live location
                                } else {
                                    // Update existing marker position
                                    truckMarker.setLatLng(userLatLng);
                                }
                            },
                            (error) => {
                                console.error("Geolocation error:", error.message);
                                // If tracking fails, show a static marker at the default location
                                if (!truckMarker) {
                                  truckMarker = L.marker(DEFAULT_CENTER, { icon: truckIcon }).addTo(map);
                                  truckMarker.bindPopup("<b>Could not get live location.</b><br>Showing default location.").openPopup();
                                }
                            },
                            {
                                enableHighAccuracy: true,
                                timeout: 10000,
                                maximumAge: 0
                            }
                        );
                    } else {
                         // Geolocation not supported, show static marker
                         L.marker(DEFAULT_CENTER, { icon: truckIcon }).addTo(map)
                            .bindPopup("<b>Geolocation not supported.</b><br>Showing default location.").openPopup();
                    }
                    
                    mapRef.current = { map, truckMarker };
                    mapInitialized.current = true;
                } catch (error) {
                    console.error("Leaflet map initialization failed:", error);
                }
            }, 100);
        }

    }, [isOpen]);
    
    // When modal closes, we destroy the map instance and clear the location watch
    useEffect(() => {
        return () => {
             if (watchId.current && navigator.geolocation) {
                navigator.geolocation.clearWatch(watchId.current);
             }
             if (mapRef.current) {
                mapRef.current.map.remove();
                mapRef.current = null;
                mapInitialized.current = false;
             }
        };
    }, []); // Run this cleanup only on component unmount

    // A separate effect to handle closing the modal specifically
     useEffect(() => {
        if (!isOpen) {
             if (watchId.current && navigator.geolocation) {
                navigator.geolocation.clearWatch(watchId.current);
                watchId.current = null;
             }
             if (mapRef.current) {
                mapRef.current.map.remove();
                mapRef.current = null;
                mapInitialized.current = false;
             }
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-4xl w-full h-[80vh] flex flex-col transform transition-all animate-fade-in-up" onClick={(e) => e.stopPropagation()} style={{ animation: 'fadeInUp 0.3s ease-out forwards' }}>
                <div className="flex justify-between items-center pb-2 mb-2 flex-shrink-0">
                    <h2 className="text-2xl font-bold text-slate-900">Live Truck Location</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 transition-colors">
                        <XMarkIcon className="w-6 h-6 text-slate-600"/>
                    </button>
                </div>
                <div id="map" className="w-full h-full rounded-lg flex-grow bg-slate-200"></div>
            </div>
            <style>{`@keyframes fadeInUp { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } } .animate-fade-in-up { animation: fadeInUp 0.3s ease-out forwards; }`}</style>
        </div>
    );
};