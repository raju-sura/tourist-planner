import React, { useContext, useState, useEffect } from 'react';
import { TripContext } from '../context/TripContext';
import { createTrip, getUserTrips } from '../services/api.service';
import AuthService from '../services/auth.service';
import { Calendar, Trash2, MapPin, IndianRupee, Compass, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getRecommendedHotels } from '../data/hotelData';

const MyTrip = () => {
    const { selectedPlaces, togglePlace, clearTrip, selectedDestination } = useContext(TripContext);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [loading, setLoading] = useState(false);
    const [generatedItinerary, setGeneratedItinerary] = useState(null);
    const [savedTrips, setSavedTrips] = useState([]);
    const [fetchingTrips, setFetchingTrips] = useState(false);

    const navigate = useNavigate();
    const user = AuthService.getCurrentUser();

    useEffect(() => {
        if (user && user.id) {
            setFetchingTrips(true);
            getUserTrips(user.id)
                .then(res => {
                    setSavedTrips(res.data);
                    if (!generatedItinerary && selectedPlaces.length === 0 && res.data.length > 0) {
                        setGeneratedItinerary(res.data[res.data.length - 1]);
                    }
                })
                .catch(err => console.error("Error fetching trips:", err))
                .finally(() => setFetchingTrips(false));
        }
    }, [selectedPlaces.length]);

    const calculateEstimate = () => {
        let days = 0;
        if (startDate && endDate) {
            const d1 = new Date(startDate);
            const d2 = new Date(endDate);
            days = Math.max(1, Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24)) + 1);
        } else {
            days = Math.ceil(selectedPlaces.length / 2);
        }
        const totalEntryFee = selectedPlaces.reduce((sum, p) => sum + p.entryFee, 0);
        const estimatedHotelCost = (days > 1 ? days - 1 : 0) * 2000;
        return { days, cost: totalEntryFee + estimatedHotelCost };
    };

    const handleGenerateItinerary = async () => {
        if (!startDate) {
            alert('Please select a start date first.');
            return;
        }
        if (selectedPlaces.length === 0) {
            alert('Please add at least one place to your trip from the Dashboard.');
            return;
        }

        setLoading(true);
        const user = AuthService.getCurrentUser();

        const payload = {
            destinationId: selectedDestination ? selectedDestination.id : null,
            placeIds: selectedPlaces.map(p => p.id),
            startDate: startDate,
            endDate: endDate || null,
            hotelId: null,
            userId: user.id
        };

        try {
            const res = await createTrip(payload);
            setGeneratedItinerary(res.data);
            clearTrip();
        } catch (err) {
            console.error("Trip creation failed, falling back to local generation", err);

            const placesPerDay = 2;
            const days = Math.ceil(selectedPlaces.length / placesPerDay);
            const totalEntryFee = selectedPlaces.reduce((sum, p) => sum + p.entryFee, 0);
            const estimatedHotelCost = (days > 1 ? days - 1 : 1) * 2000;

            const itineraries = [];
            for (let i = 0; i < selectedPlaces.length; i += placesPerDay) {
                const dayNum = Math.floor(i / placesPerDay) + 1;
                const dateObj = new Date(startDate);
                dateObj.setDate(dateObj.getDate() + dayNum - 1);
                const dayPlaces = selectedPlaces.slice(i, i + placesPerDay);
                itineraries.push({
                    dayNumber: dayNum,
                    date: dateObj.toISOString().split('T')[0],
                    activityDescription: "Visit " + dayPlaces.map(p => p.name).join(" and ")
                });
            }

            const endDateObj = new Date(startDate);
            endDateObj.setDate(endDateObj.getDate() + (days > 0 ? days - 1 : 0));

            setGeneratedItinerary({
                startDate: startDate,
                endDate: endDateObj.toISOString().split('T')[0],
                totalCost: totalEntryFee + estimatedHotelCost,
                itineraries: itineraries
            });

            clearTrip();
        } finally {
            setLoading(false);
        }
    };

    /* ── Itinerary View ── */
    if (generatedItinerary) {
        return (
            <div className="animate-fade-in" style={{ paddingBottom: '2rem', maxWidth: '820px', margin: '0 auto' }}>
                {/* Success Banner */}
                <div style={{
                    background: 'linear-gradient(135deg, rgba(194,98,45,0.18), rgba(212,168,67,0.12))',
                    border: '1px solid rgba(194,98,45,0.3)',
                    borderRadius: '20px', padding: '2.5rem', textAlign: 'center', marginBottom: '2rem'
                }}>
                    <div style={{
                        width: 64, height: 64, borderRadius: '50%',
                        background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.25)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem'
                    }}>
                        <Sparkles size={28} style={{ color: 'var(--accent-light)' }} />
                    </div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.4rem', fontFamily: "'Playfair Display', serif", color: '#10b981' }}>
                        Trip Generated! 🎉
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                        Your custom itinerary is ready for your adventure.
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                        {[
                            { label: 'Start Date', value: generatedItinerary.startDate },
                            { label: 'End Date',   value: generatedItinerary.endDate },
                            { label: 'Total Cost', value: `₹${Number(generatedItinerary.totalCost || 0).toLocaleString()}` },
                        ].map(s => (
                            <div key={s.label} style={{
                                background: 'rgba(0,0,0,0.35)', padding: '1rem 1.75rem',
                                borderRadius: '14px', minWidth: '140px'
                            }}>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.4rem' }}>{s.label}</p>
                                <p style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--accent-light)' }}>{s.value}</p>
                            </div>
                        ))}
                    </div>

                    <div style={{ marginTop: '2rem', textAlign: 'left' }}>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-primary)' }}>
                            <span style={{ fontSize: '1.2rem' }}>🏨</span> Recommended Hotels
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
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

                {/* Day-by-day */}
                <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1rem', fontSize: '1.4rem' }}>
                    Your Day-by-Day Itinerary
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
                    {generatedItinerary.itineraries?.map((dayPlan, idx) => (
                        <div key={idx} style={{
                            display: 'flex', gap: '1rem', alignItems: 'flex-start',
                            padding: '1.25rem 1.5rem',
                            background: 'var(--bg-card)', borderRadius: '14px',
                            border: '1px solid var(--border)',
                            borderLeft: '4px solid var(--primary)'
                        }}>
                            <div style={{
                                width: 42, height: 42, borderRadius: '10px',
                                background: 'rgba(194,98,45,0.15)', border: '1px solid rgba(194,98,45,0.3)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontWeight: 800, fontSize: '0.85rem', color: 'var(--primary-light)', flexShrink: 0,
                                flexDirection: 'column', gap: '1px'
                            }}>
                                <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>DAY</span>
                                {dayPlan.dayNumber}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                                    <Calendar size={14} style={{ color: 'var(--accent-light)' }} />
                                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{dayPlan.date}</span>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{dayPlan.activityDescription}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <button
                    className="btn btn-primary w-full"
                    onClick={() => { setGeneratedItinerary(null); window.location.reload(); }}
                    style={{ padding: '1rem', fontSize: '1rem', borderRadius: '14px', justifyContent: 'center' }}
                    id="view-trip-history-btn"
                >
                    View Trip History & Plan Again
                </button>
            </div>
        );
    }

    const est = calculateEstimate();

    return (
        <div className="animate-fade-in" style={{ paddingBottom: '2rem', display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>

            {/* Trip Builder Column */}
            <div style={{ flex: 1 }}>
                <h1 style={{ fontSize: '2rem', fontFamily: "'Playfair Display', serif", marginBottom: '0.4rem' }}>
                    Trip Cart 🧳
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    Review your selected destinations and finalize your itinerary.
                </p>

                {selectedPlaces.length === 0 ? (
                    <div style={{
                        textAlign: 'center', padding: '3.5rem 2rem',
                        background: 'var(--bg-card)', border: '1px solid var(--border)',
                        borderRadius: '16px'
                    }}>
                        <div style={{
                            width: 72, height: 72, borderRadius: '50%',
                            background: 'rgba(194,98,45,0.1)', border: '1px solid rgba(194,98,45,0.2)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            margin: '0 auto 1.25rem'
                        }}>
                            <MapPin size={32} style={{ color: 'var(--text-muted)' }} />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', fontFamily: "'Playfair Display', serif" }}>
                            Your trip cart is empty
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                            Head to the Dashboard to explore and add Indian destinations.
                        </p>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/dashboard')}
                            id="explore-btn"
                        >
                            <Compass size={16} />
                            Explore Destinations
                        </button>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                        {selectedPlaces.map(place => (
                            <div key={place.id} style={{
                                display: 'flex', alignItems: 'center', gap: '1rem',
                                padding: '1rem 1.25rem',
                                background: 'var(--bg-card)', borderRadius: '14px',
                                border: '1px solid var(--border)',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(194,98,45,0.35)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
                            >
                                <img
                                    src={place.imageUrl || "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=150"}
                                    alt={place.name}
                                    style={{ width: '72px', height: '72px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }}
                                />
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1rem', marginBottom: '0.25rem' }}>
                                        {place.name}
                                    </h4>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <MapPin size={12} style={{ color: 'var(--accent-light)' }} />
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            {place.stateName || place.state}
                                        </span>
                                        <span style={{ color: 'var(--border)' }}>•</span>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                            {place.entryFee > 0 ? `₹${place.entryFee} Entry` : 'Free Entry'}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => togglePlace(place)}
                                    style={{
                                        background: 'rgba(232,97,74,0.08)', border: '1px solid rgba(232,97,74,0.2)',
                                        color: '#f0a090', borderRadius: '8px', padding: '0.5rem',
                                        cursor: 'pointer', flexShrink: 0, transition: 'all 0.2s ease'
                                    }}
                                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(232,97,74,0.18)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(232,97,74,0.08)'; }}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Summary Sidebar */}
            <div style={{ width: '380px', position: 'sticky', top: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

                {/* Itinerary Builder */}
                <div style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '16px', padding: '1.75rem',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
                }}>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1.5rem', fontSize: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                        Itinerary Builder
                    </h2>

                    {[
                        { label: 'Selected Places', value: `${selectedPlaces.length} destination${selectedPlaces.length !== 1 ? 's' : ''}` },
                        { label: 'Estimated Duration', value: `${est.days} ${est.days === 1 ? 'Day' : 'Days'}` },
                    ].map(item => (
                        <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.label}</span>
                            <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '1rem' }}>{item.value}</span>
                        </div>
                    ))}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <IndianRupee size={15} /> Estimated Cost
                        </span>
                        <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--accent-light)' }}>₹{est.cost.toLocaleString()}</span>
                    </div>

                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontStyle: 'italic', textAlign: 'center' }}>
                        * Hotel ₹2000/night + entry fees
                    </p>

                    {/* Dates */}
                    <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                Start Date
                            </label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={e => setStartDate(e.target.value)}
                                min={new Date().toISOString().split('T')[0]}
                                style={{ width: '100%', fontSize: '0.9rem' }}
                                id="start-date-input"
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                End Date
                            </label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={e => setEndDate(e.target.value)}
                                min={startDate || new Date().toISOString().split('T')[0]}
                                style={{ width: '100%', fontSize: '0.9rem' }}
                                id="end-date-input"
                            />
                        </div>
                    </div>

                    <button
                        onClick={handleGenerateItinerary}
                        disabled={loading || selectedPlaces.length === 0 || !startDate}
                        className="btn btn-primary w-full"
                        style={{ padding: '1rem', fontSize: '1rem', fontWeight: 800, justifyContent: 'center', borderRadius: '12px' }}
                        id="generate-itinerary-btn"
                    >
                        {loading ? 'Generating Itinerary...' : '✦ Build Automated Itinerary'}
                    </button>
                </div>

                {/* Saved Trips */}
                <div style={{
                    background: 'var(--bg-card)', border: '1px solid var(--border)',
                    borderRadius: '16px', padding: '1.75rem'
                }}>
                    <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: '1.5rem', fontSize: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border)' }}>
                        My Saved Trips
                    </h2>

                    {fetchingTrips ? (
                        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Loading your adventures...</p>
                        </div>
                    ) : savedTrips.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                            <Compass size={32} style={{ color: 'var(--text-muted)', margin: '0 auto 0.75rem', display: 'block' }} />
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No saved trips yet. Build one above!</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', maxHeight: '380px', overflowY: 'auto' }}>
                            {[...savedTrips].reverse().map(trip => (
                                <div
                                    key={trip.id}
                                    onClick={() => setGeneratedItinerary(trip)}
                                    style={{
                                        padding: '1rem',
                                        background: generatedItinerary?.id === trip.id
                                            ? 'rgba(194,98,45,0.12)'
                                            : 'rgba(240,200,150,0.03)',
                                        borderRadius: '12px',
                                        border: `1px solid ${generatedItinerary?.id === trip.id ? 'rgba(194,98,45,0.4)' : 'rgba(240,200,150,0.08)'}`,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease'
                                    }}
                                    onMouseEnter={e => { if (generatedItinerary?.id !== trip.id) e.currentTarget.style.borderColor = 'rgba(194,98,45,0.3)'; }}
                                    onMouseLeave={e => { if (generatedItinerary?.id !== trip.id) e.currentTarget.style.borderColor = 'rgba(240,200,150,0.08)'; }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                                        <span style={{ fontWeight: 700, color: 'var(--primary-light)', fontSize: '0.8rem' }}>
                                            {trip.startDate}{trip.endDate ? ` — ${trip.endDate}` : ''}
                                        </span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent-light)' }}>
                                            ₹{trip.totalCost?.toLocaleString() || 0}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {trip.itineraries?.[0]?.activityDescription || 'Adventure Trip'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyTrip;
