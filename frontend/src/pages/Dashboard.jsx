import React, { useState, useEffect, useMemo, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTrip, getTrips, getPlaces } from '../services/api.service';
import AuthService from '../services/auth.service';
import { TripContext } from '../context/TripContext';
import INDIAN_STATES, { getAllPlaces } from '../data/statesData';
import {
  MapPin, Search, Trash2, CheckCircle2, Map as MapIcon, Grid,
  Sparkles, PlusCircle, Navigation2, ShoppingBag, X, Compass
} from 'lucide-react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import { getRecommendedHotels } from '../data/hotelData';

const mapContainerStyle = { width: '100%', height: '600px', borderRadius: '1rem', border: '1px solid rgba(240,200,150,0.15)' };
const center = { lat: 20.5937, lng: 78.9629 };
const mapOptions = {
  styles: [
    { elementType: "geometry", stylers: [{ color: "#1a1208" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#1a1208" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#9a7755" }] },
    { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#2a1e0e" }] },
    { featureType: "administrative.country", elementType: "labels.text.fill", stylers: [{ color: "#c4905a" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#3a2a18" }] },
    { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#201808" }] },
    { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#4a3320" }] },
    { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#1a0e05" }] },
    { featureType: "road.highway", elementType: "labels.text.fill", stylers: [{ color: "#c4905a" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#0d1a2a" }] },
    { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#4a6a8a" }] },
    { featureType: "poi", elementType: "geometry", stylers: [{ color: "#221709" }] },
    { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#1a2a12" }] },
    { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2a1e0e" }] },
  ]
};

const Dashboard = () => {
  const [selectedState, setSelectedState] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [loading, setLoading] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState(null);
  const [pastTrips, setPastTrips] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const [placesData, setPlacesData] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [selectedMarker, setSelectedMarker] = useState(null);

  const { togglePlace, selectedPlaces, clearTrip } = useContext(TripContext);
  const user = AuthService.getCurrentUser();

  const navigate = useNavigate();
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  useEffect(() => {
    getTrips().then(res => setPastTrips(res.data)).catch(() => {});
    getPlaces().then(res => setPlacesData(res.data)).catch(() => {});
  }, []);

  const places = useMemo(() => {
    const staticPlaces = getAllPlaces();
    const normalize = s => s ? s.trim().toLowerCase() : '';
    
    let rawMatches = placesData
      .filter(p => staticPlaces.some(sp => normalize(sp.name) === normalize(p.name)))
      .map(p => {
         const match = staticPlaces.find(sp => normalize(sp.name) === normalize(p.name));
         return { ...p, imageUrl: match.image, description: match.description, entryFee: match.entryFee || 0, stateName: match.stateName };
      });

    let pool = [];
    const seen = new Set();
    rawMatches.forEach(p => {
      const normName = normalize(p.name);
      if (!seen.has(normName)) {
        seen.add(normName);
        pool.push(p);
      }
    });

    if (selectedState) {
      pool = pool.filter(p => p.state === selectedState || p.stateName === selectedState);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return pool.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.state && p.state.toLowerCase().includes(q)) ||
        (p.stateName && p.stateName.toLowerCase().includes(q))
      );
    }
    return pool;
  }, [selectedState, searchQuery, placesData, INDIAN_STATES]);

  const isSelected = id => selectedPlaces.some(p => p.id === id);

  const est = useMemo(() => {
    let days = 0;
    if (startDate && endDate) {
      const d1 = new Date(startDate);
      const d2 = new Date(endDate);
      days = Math.max(1, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)));
    } else {
      days = Math.ceil(selectedPlaces.length / 2) || 0;
    }
    const totalEntryFee = selectedPlaces.reduce((s, p) => s + (p.entryFee || 0), 0) * travelers;
    const roomsRequired = Math.ceil(travelers / 2);
    const totalHotelCost = days > 0 ? (days * roomsRequired * 2000) : 0;
    return { days, cost: totalEntryFee + totalHotelCost, entryFee: totalEntryFee, hotel: totalHotelCost };
  }, [selectedPlaces, travelers, startDate, endDate]);

  const handleGenerate = async () => {
    if (!startDate) return alert('Pick a departure date first!');
    if (!endDate) return alert('Pick an end date first!');
    if (new Date(endDate) < new Date(startDate)) return alert('End date must be after departure date!');
    if (!selectedPlaces.length) return alert('Add at least one place to your trip!');
    setLoading(true);

    try {
      await createTrip({ destinationId: null, placeIds: selectedPlaces.map(p => p.id), startDate, endDate, hotelId: null, userId: user?.id });
      clearTrip();
      setShowCart(false);
      navigate('/mytrip');
    } catch (err) {
      console.error("Trip creation failed", err);
      alert("Failed to save trip. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const getUnsplashFallback = () =>
    `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80`;

  if (generatedItinerary) {
    return (
      <div className="animate-in" style={{ maxWidth: '820px', margin: '0 auto', paddingBottom: '3rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(194,98,45,0.18), rgba(212,168,67,0.1))',
          border: '1px solid rgba(194,98,45,0.3)',
          borderRadius: '20px', padding: '3rem', textAlign: 'center', marginBottom: '2rem'
        }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(212,168,67,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <Sparkles size={30} style={{ color: 'var(--accent-light)' }} />
          </div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Your Trip is Ready! 🎉</h1>
          <p style={{ color: 'var(--text-secondary)' }} className="mb-8">Your personalised India adventure has been crafted.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Departure', value: generatedItinerary.startDate },
              { label: 'Return',    value: generatedItinerary.endDate },
              { label: 'Est. Cost', value: `₹${Number(generatedItinerary.totalCost || est.cost).toLocaleString()}` },
            ].map(s => (
              <div key={s.label} style={{ background: 'rgba(0,0,0,0.35)', padding: '1rem 1.75rem', borderRadius: '14px', minWidth: '140px' }}>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>{s.label}</p>
                <p style={{ fontWeight: 800, fontSize: '1.3rem', color: 'var(--accent-light)' }}>{s.value}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-primary)' }}>
              <span style={{ fontSize: '1.2rem' }}>🏨</span> Recommended Hotels
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {getRecommendedHotels(generatedItinerary?.itineraries?.map(i => i.activityDescription) || []).map(hotel => (
                <div key={hotel.name} style={{
                  background: 'rgba(0,0,0,0.25)', border: '1px solid rgba(255,255,255,0.08)',
                  padding: '1rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.3rem',
                  transition: 'transform 0.2s', cursor: 'pointer'
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>{hotel.name}</h4>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.2rem' }}>
                    <span style={{ color: '#fbbf24', fontSize: '0.85rem', letterSpacing: '1px' }}>{hotel.rating}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.1)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>{hotel.type}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '1rem', fontWeight: 800, color: 'var(--accent-light)', marginTop: '0.6rem' }}>
                    {hotel.price} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>/ night</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <h2 style={{ fontWeight: 700, fontSize: '1.3rem', marginBottom: '1rem' }}>Day-by-Day Itinerary</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
          {generatedItinerary.itineraries?.map((day, i) => (
            <div key={i} style={{
              display: 'flex', gap: '1rem', alignItems: 'flex-start',
              background: 'var(--bg-card)', border: '1px solid var(--border)',
              borderRadius: '12px', padding: '1.25rem 1.5rem'
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: '10px',
                background: 'rgba(194,98,45,0.15)', border: '1px solid rgba(194,98,45,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: '0.8rem', color: 'var(--primary-light)', flexShrink: 0
              }}>
                D{day.dayNumber}
              </div>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>{day.date}</p>
                <p style={{ color: 'var(--text-secondary)' }}>{day.activityDescription}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setGeneratedItinerary(null)}
          style={{
            width: '100%', padding: '1rem', borderRadius: '12px', fontWeight: 700, fontSize: '1rem',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
            color: 'white', border: 'none', cursor: 'pointer'
          }}
        >
          ← Plan Another Trip
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem' }}>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.2rem', fontFamily: "'Playfair Display', serif" }}>
            Explore India 🇮🇳
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            {places.length} destinations awaiting you
          </p>
        </div>

        <button
          onClick={() => navigate('/mytrip')}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            padding: '0.7rem 1.25rem', borderRadius: '12px', border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
            color: 'white', fontWeight: 700, fontSize: '0.9rem', position: 'relative',
            boxShadow: 'var(--shadow-glow-amber)', transition: 'all 0.3s ease'
          }}
          id="view-trip-btn"
        >
          <ShoppingBag size={18} />
          View Trip Summary
          {selectedPlaces.length > 0 && (
            <span style={{
              position: 'absolute', top: '-8px', right: '-8px',
              width: '22px', height: '22px', borderRadius: '50%',
              background: 'var(--accent)', color: '#1a0e00',
              fontSize: '0.7rem', fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>{selectedPlaces.length}</span>
          )}
        </button>
      </div>

      {/* Filters & View Toggle */}
      <div style={{
        display: 'flex', gap: '0.75rem', marginBottom: '1.5rem',
        background: 'var(--bg-card)', borderRadius: '14px',
        border: '1px solid var(--border)', padding: '1rem', flexWrap: 'wrap'
      }}>
        <select
          value={selectedState}
          onChange={e => setSelectedState(e.target.value)}
          style={{ flex: '0 0 220px', marginBottom: 0, borderRadius: '10px' }}
          id="state-filter"
        >
          <option value="">🌍 All States</option>
          {INDIAN_STATES.map(s => (
            <option key={s.name} value={s.name}>{s.emoji} {s.name}</option>
          ))}
        </select>

        <div style={{ flex: 1, position: 'relative', minWidth: '200px' }}>
          <Search size={16} style={{
            position: 'absolute', left: '0.85rem', top: '50%',
            transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none'
          }} />
          <input
            type="text"
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '2.5rem', marginBottom: 0, borderRadius: '10px', width: '100%' }}
            id="search-input"
          />
        </div>

        <div style={{ display: 'flex', background: 'rgba(0,0,0,0.25)', borderRadius: '10px', padding: '0.2rem' }}>
           <button onClick={() => setViewMode('grid')} style={{
             display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', borderRadius: '8px', border: 'none',
             background: viewMode === 'grid' ? 'var(--primary)' : 'transparent',
             color: viewMode === 'grid' ? 'white' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 700,
             fontFamily: "'Nunito', sans-serif", fontSize: '0.85rem'
           }} id="grid-view-btn">
             <Grid size={16} /> Grid
           </button>
           <button onClick={() => setViewMode('map')} style={{
             display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem', borderRadius: '8px', border: 'none',
             background: viewMode === 'map' ? 'var(--primary)' : 'transparent',
             color: viewMode === 'map' ? 'white' : 'var(--text-muted)', cursor: 'pointer', fontWeight: 700,
             fontFamily: "'Nunito', sans-serif", fontSize: '0.85rem'
           }} id="map-view-btn">
             <MapIcon size={16} /> Map
           </button>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'map' ? (
        <div style={{ padding: '1rem', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border)' }}>
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={center}
              zoom={5}
              options={mapOptions}
              onClick={() => setSelectedMarker(null)}
            >
              {places.filter(p => p.latitude && p.longitude).map((place) => (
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
                  <div style={{ color: '#1a1208', padding: '0.5rem', maxWidth: '250px' }}>
                    <h3 style={{ margin: '0 0 0.35rem 0', fontSize: '1rem', fontWeight: 'bold' }}>{selectedMarker.name}</h3>
                    <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.85rem', color: '#7a5a3a' }}>{selectedMarker.state}</p>
                    <button 
                      onClick={() => togglePlace(selectedMarker)} 
                      style={{
                        width: '100%', padding: '0.5rem', borderRadius: '6px', border: 'none',
                        fontWeight: 'bold', cursor: 'pointer', fontSize: '0.85rem',
                        background: isSelected(selectedMarker.id) ? '#6b9e7a' : '#c2622d',
                        color: 'white', transition: 'background 0.3s'
                      }}
                    >
                      {isSelected(selectedMarker.id) ? '✓ Added to Trip' : '+ Add to Trip'}
                    </button>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          ) : (
            <div style={{ height: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p style={{ color: 'var(--text-muted)' }}>Loading Map...</p>
            </div>
          )}
        </div>
      ) : (
        <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {places.length > 0 ? places.map(place => {
            const selected = isSelected(place.id);
            const imgSrc = place.imageUrl || getUnsplashFallback(place.name);
            return (
              <div
                key={place.id}
                className={`dest-card ${selected ? 'selected' : ''}`}
              >
                <div style={{ position: 'relative', height: '185px', overflow: 'hidden' }}>
                  <img
                    src={imgSrc} alt={place.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.07)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '90px', background: 'linear-gradient(to top, rgba(10,6,2,0.85), transparent)' }} />
                  <div style={{
                    position: 'absolute', top: '0.75rem', left: '0.75rem',
                    background: 'rgba(10,6,2,0.65)', backdropFilter: 'blur(8px)',
                    padding: '0.25rem 0.65rem', borderRadius: '99px',
                    fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-light)',
                    display: 'flex', alignItems: 'center', gap: '0.25rem'
                  }}>
                    <MapPin size={10} />
                    {place.state || place.stateName}
                  </div>
                  {selected && (
                    <div style={{
                      position: 'absolute', top: '0.75rem', right: '0.75rem',
                      background: 'rgba(194,98,45,0.9)', borderRadius: '50%',
                      width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <CheckCircle2 size={16} color="white" />
                    </div>
                  )}
                </div>

                <div style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                    <h3 style={{ fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.3, flex: 1, paddingRight: '0.5rem', fontFamily: "'Playfair Display', serif" }}>
                      {place.name}
                    </h3>
                    <span style={{
                      fontSize: '0.73rem', fontWeight: 800, padding: '0.2rem 0.6rem',
                      borderRadius: '20px', background: 'rgba(212,168,67,0.12)',
                      color: 'var(--accent-light)', border: '1px solid rgba(212,168,67,0.2)',
                      whiteSpace: 'nowrap'
                    }}>
                      {place.entryFee > 0 ? `₹${place.entryFee}` : 'Free'}
                    </span>
                  </div>
                  <p style={{
                    fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem',
                    lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical', overflow: 'hidden'
                  }}>
                    {place.description}
                  </p>
                  <button
                    onClick={() => { togglePlace(place); if (!selected) setShowCart(false); }}
                    style={{
                      width: '100%', padding: '0.6rem', borderRadius: '10px',
                      border: selected ? '1px solid rgba(194,98,45,0.4)' : 'none',
                      background: selected
                        ? 'rgba(194,98,45,0.12)'
                        : 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                      color: selected ? 'var(--primary-light)' : 'white',
                      fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      gap: '0.4rem', transition: 'all 0.25s ease',
                      fontFamily: "'Nunito', sans-serif"
                    }}
                  >
                    {selected ? <><CheckCircle2 size={15} /> Added to Trip</> : <><PlusCircle size={15} /> Add to Trip</>}
                  </button>
                </div>
              </div>
            );
          }) : (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem 2rem' }}>
              <Compass size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem', display: 'block' }} />
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>No destinations found. Adjust your filters or wait for data to load.</p>
            </div>
          )}
        </div>
      )}

      {/* Cart Drawer */}
      {showCart && (
        <>
          <div onClick={() => setShowCart(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', zIndex: 200 }} />
          <div style={{
            position: 'fixed', right: 0, top: 0, bottom: 0, width: '420px',
            background: 'var(--bg-elevated)', borderLeft: '1px solid var(--border)',
            zIndex: 201, display: 'flex', flexDirection: 'column',
            animation: 'slideIn 0.3s ease'
          }}>
            <style>{`@keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }`}</style>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <ShoppingBag size={22} style={{ color: 'var(--accent-light)' }} />
                <h2 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', serif", fontWeight: 700, margin: 0 }}>Trip Planner</h2>
                <span style={{ background: 'var(--primary)', color: 'white', borderRadius: '99px', padding: '0.1rem 0.55rem', fontSize: '0.75rem', fontWeight: 800 }}>{selectedPlaces.length}</span>
              </div>
              <button onClick={() => setShowCart(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: '0.25rem' }}><X size={22} /></button>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.5rem' }}>
              {selectedPlaces.length === 0 ? (
                <div style={{ textAlign: 'center', paddingTop: '4rem' }}>
                  <ShoppingBag size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem' }} />
                  <p style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Your cart is empty</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {selectedPlaces.map(p => (
                    <div key={p.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border)', padding: '0.75rem' }}>
                      <img src={p.imageUrl || getUnsplashFallback(p.name)} alt={p.name} style={{ width: 56, height: 56, borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 700, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.stateName || p.state} • ₹{p.entryFee || 0}/person</p>
                      </div>
                      <button onClick={() => togglePlace(p)} style={{ background: 'rgba(232,97,74,0.1)', border: '1px solid rgba(232,97,74,0.25)', color: '#f0a090', borderRadius: '8px', padding: '0.4rem', cursor: 'pointer', flexShrink: 0 }}><Trash2 size={15} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedPlaces.length > 0 && (
              <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Travelers</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <button onClick={() => setTravelers(t => Math.max(1, t - 1))} style={{ width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border)', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 'bold' }}>-</button>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', minWidth: '20px', textAlign: 'center' }}>{travelers}</span>
                      <button onClick={() => setTravelers(t => t + 1)} style={{ width: '26px', height: '26px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px', background: 'var(--bg-card)', border: '1px solid var(--border)', cursor: 'pointer', color: 'var(--text-primary)', fontWeight: 'bold' }}>+</button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Entry Fees</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.85rem' }}>₹{est.entryFee.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Hotel (₹2000/room/night)</span>
                    <span style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.85rem' }}>₹{est.hotel.toLocaleString()}</span>
                  </div>
                  <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.6rem', display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 700, fontSize: '1rem' }}>Total Estimate</span>
                    <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--accent-light)' }}>₹{est.cost.toLocaleString()}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Departure</label>
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} min={new Date().toISOString().split('T')[0]} style={{ width: '100%' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Return</label>
                    <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} min={startDate || new Date().toISOString().split('T')[0]} style={{ width: '100%' }} />
                  </div>
                </div>
                <button
                  onClick={handleGenerate}
                  disabled={loading || !startDate || !endDate}
                  style={{
                    width: '100%', padding: '0.9rem', borderRadius: '12px', border: 'none',
                    fontWeight: 800, fontSize: '1rem', cursor: loading || !startDate || !endDate ? 'not-allowed' : 'pointer',
                    background: loading || !startDate || !endDate
                      ? 'rgba(255,255,255,0.07)'
                      : 'linear-gradient(135deg, var(--primary), var(--accent))',
                    color: loading || !startDate || !endDate ? 'var(--text-muted)' : (loading || !startDate || !endDate ? 'var(--text-muted)' : '#1a0e00'),
                    fontFamily: "'Nunito', sans-serif"
                  }}
                  id="build-itinerary-btn"
                >
                  {loading ? 'Generating...' : 'Build My Itinerary →'}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
