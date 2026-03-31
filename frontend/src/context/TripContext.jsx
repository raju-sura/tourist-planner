import React, { createContext, useState } from 'react';

export const TripContext = createContext();

export const TripProvider = ({ children }) => {
    const [selectedPlaces, setSelectedPlaces] = useState([]);
    const [selectedDestination, setSelectedDestination] = useState(null);

    const togglePlace = (place) => {
        setSelectedPlaces(prev => {
            const exists = prev.find(p => p.id === place.id);
            if (exists) {
                return prev.filter(p => p.id !== place.id);
            } else {
                return [...prev, place];
            }
        });
    };

    const clearTrip = () => {
        setSelectedPlaces([]);
        setSelectedDestination(null);
    };

    return (
        <TripContext.Provider value={{
            selectedPlaces, setSelectedPlaces,
            selectedDestination, setSelectedDestination,
            togglePlace, clearTrip
        }}>
            {children}
        </TripContext.Provider>
    );
};
