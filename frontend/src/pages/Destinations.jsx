import React, { useState, useEffect, useContext, useCallback } from 'react';
import { getPlaces } from '../services/api.service';
import { TripContext } from '../context/TripContext';
import { getAllPlaces } from '../data/statesData';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { MapPin, Compass } from 'lucide-react';

const containerStyle = {
  width: '100%',
  height: '72vh',
  borderRadius: '1rem',
  border: '1px solid rgba(240,200,150,0.12)'
};

const center = {
  lat: 20.5937,
  lng: 78.9629
};

// Warm earthy map style
const mapOptions = {
  styles: [
    { elementType: "geometry", stylers: [{ color: "#1a1208" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#1a1208" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#9a7755" }] },
    { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#2a1e0e" }] },
    { featureType: "administrative.country", elementType: "labels.text.fill", stylers: [{ color: "#c4905a" }] },
    { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d4a843" }] },
    { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#c4905a" }] },
    { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#1a2a12" }] },
    { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#6b9e7a" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#3a2a18" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#201808" }] },
    { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9a7755" }] },
    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#4a3320" }] },
    { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1a0e05" }] },
    { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#f0c96b" }] },
    { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2a1e0e" }] },
    { featureType: "transit.station", elementType: "labels.text.fill", stylers: [{ color: "#c4905a" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#0d1a2a" }] },
    { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#4a6a8a" }] },
    { featureType: "water", elementType: "labels.text.stroke", stylers: [{ color: "#0d1a2a" }] },
  ],
  disableDefaultUI: false,
  zoomControl: true,
};

const Destinations = () => {
  const [places, setPlaces] = useState([]);
  const [selectedMarker, setSelectedMarker] = useState(null);
  
  const { togglePlace, selectedPlaces } = useContext(TripContext);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  const [map, setMap] = useState(null);

  const onLoad = useCallback(function callback(map) {
    setMap(map);
  }, []);

  const onUnmount = useCallback(function callback(map) {
    setMap(null);
  }, []);

  useEffect(() => {
    getPlaces()
      .then(res => {
        const staticPlaces = getAllPlaces();
        const normalize = s => s ? s.trim().toLowerCase() : '';

        let rawPlaces = res.data
          .filter(p => p.latitude && p.longitude && staticPlaces.some(sp => normalize(sp.name) === normalize(p.name)))
          .map(p => {
             const match = staticPlaces.find(sp => normalize(sp.name) === normalize(p.name));
             return { ...p, imageUrl: match.image, description: match.description, stateName: match.stateName, entryFee: match.entryFee || 0 };
          });

        let validPlaces = [];
        const seen = new Set();
        rawPlaces.forEach(p => {
          const normName = normalize(p.name);
          if (!seen.has(normName)) {
             seen.add(normName);
             validPlaces.push(p);
          }
        });

        setPlaces(validPlaces);
      })
      .catch(err => console.error("Error fetching places", err));
  }, []);

  const isSelected = (placeId) => {
    return selectedPlaces.some(p => p.id === placeId);
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '2rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontFamily: "'Playfair Display', serif", fontWeight: 800, marginBottom: '0.3rem' }}>
          Explore Indian Destinations 🗺️
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Click map markers to explore famous places — add them directly to your trip itinerary.
          {selectedPlaces.length > 0 && (
            <span style={{ marginLeft: '0.75rem', color: 'var(--accent-light)', fontWeight: 700 }}>
              {selectedPlaces.length} place{selectedPlaces.length !== 1 ? 's' : ''} selected
            </span>
          )}
        </p>
      </div>

      {/* Map Panel */}
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: '18px', padding: '1.25rem',
        boxShadow: '0 4px 30px rgba(0,0,0,0.4)'
      }}>
        {isLoaded ? (
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={5}
            onLoad={onLoad}
            onUnmount={onUnmount}
            options={mapOptions}
            onClick={() => setSelectedMarker(null)}
          >
            {places.map((place) => (
              <Marker
                key={place.id}
                position={{ lat: place.latitude, lng: place.longitude }}
                onClick={() => setSelectedMarker(place)}
                animation={window.google.maps?.Animation?.DROP}
              />
            ))}

            {selectedMarker && (
              <InfoWindow
                position={{ lat: selectedMarker.latitude, lng: selectedMarker.longitude }}
                onCloseClick={() => setSelectedMarker(null)}
              >
                <div style={{ color: '#1a0e05', padding: '0.25rem', maxWidth: '260px', fontFamily: "'Nunito', sans-serif" }}>
                  <h3 style={{ margin: '0 0 0.3rem 0', fontSize: '1.05rem', fontWeight: 'bold', fontFamily: "'Playfair Display', serif" }}>
                    {selectedMarker.name}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.5rem' }}>
                    <MapPin size={11} style={{ color: '#c2622d' }} />
                    <span style={{ fontWeight: 700, color: '#7a4a2a', fontSize: '0.82rem' }}>{selectedMarker.state || selectedMarker.stateName}</span>
                    <span style={{ fontSize: '0.78rem', color: '#8a6a4a', marginLeft: '0.5rem' }}>
                      {selectedMarker.entryFee > 0 ? `₹${selectedMarker.entryFee}` : 'Free'}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.83rem', color: '#5a4030', lineHeight: 1.5 }}>
                    {selectedMarker.description?.slice(0, 100)}{selectedMarker.description?.length > 100 ? '...' : ''}
                  </p>
                  
                  <button 
                    onClick={() => togglePlace(selectedMarker)} 
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '7px',
                      border: 'none',
                      fontWeight: 700,
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      background: isSelected(selectedMarker.id) ? '#6b9e7a' : '#c2622d',
                      color: 'white',
                      transition: 'all 0.25s ease',
                      fontFamily: "'Nunito', sans-serif"
                    }}
                  >
                    {isSelected(selectedMarker.id) ? '✓ Added to Trip' : '+ Add to Trip'}
                  </button>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        ) : (
          <div style={{ height: '72vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <Compass size={40} style={{ color: 'var(--text-muted)', animation: 'spin 2s linear infinite' }} />
            <p style={{ color: 'var(--text-muted)' }}>Loading interactive map...</p>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </div>
        )}
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex', gap: '1.5rem', marginTop: '1rem',
        padding: '0.75rem 1rem', background: 'var(--bg-card)',
        borderRadius: '10px', border: '1px solid var(--border)', flexWrap: 'wrap'
      }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>
          📍 {places.length} destinations loaded
        </span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>•</span>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Click any marker to view details and add to your trip
        </span>
        {selectedPlaces.length > 0 && (
          <>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>•</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-light)', fontWeight: 700 }}>
              ✦ {selectedPlaces.length} place{selectedPlaces.length !== 1 ? 's' : ''} in your trip
            </span>
          </>
        )}
      </div>
    </div>
  );
};

export default Destinations;
