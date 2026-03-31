package com.tourist.backend.controllers;

import com.tourist.backend.models.Hotel;
import com.tourist.backend.models.Destination;
import com.tourist.backend.models.Place;
import com.tourist.backend.models.Itinerary;
import com.tourist.backend.models.Trip;
import com.tourist.backend.models.User;
import com.tourist.backend.repositories.TripRepository;
import com.tourist.backend.repositories.PlaceRepository;
import com.tourist.backend.repositories.UserRepository;
import com.tourist.backend.repositories.DestinationRepository;
import com.tourist.backend.dto.TripRequestDTO;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.ArrayList;
import java.time.LocalDate;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/trips")
public class TripController {
    @Autowired private TripRepository tripRepository;
    @Autowired private PlaceRepository placeRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private DestinationRepository destinationRepository;

    @GetMapping
    public List<Trip> getAllTrips() {
        return tripRepository.findAll();
    }

    @GetMapping("/user/{userId}")
    public List<Trip> getUserTrips(@PathVariable Long userId) {
        return tripRepository.findByUserId(userId);
    }

    @PostMapping
    public Trip createTrip(@RequestBody TripRequestDTO req) {
        Trip trip = new Trip();
        
        User user = null;
        if (req.getUserId() != null) {
            user = userRepository.findById(req.getUserId()).orElse(null);
        }
        
        Destination dest = null;
        if (req.getDestinationId() != null) {
            dest = destinationRepository.findById(req.getDestinationId()).orElse(null);
        }
        
        trip.setUser(user);
        trip.setDestination(dest);
        trip.setStartDate(req.getStartDate());

        List<Place> selectedPlaces = new ArrayList<>();
        if (req.getPlaceIds() != null && !req.getPlaceIds().isEmpty()) {
            selectedPlaces = placeRepository.findAllById(req.getPlaceIds());
        }
        
        // Calculate Duration and Pacing
        long totalDays = 1;
        if (req.getEndDate() != null && !req.getEndDate().isBefore(req.getStartDate())) {
            totalDays = java.time.temporal.ChronoUnit.DAYS.between(req.getStartDate(), req.getEndDate()) + 1;
            trip.setEndDate(req.getEndDate());
        } else {
            // Default pacing if no end date provided: 2 places per day
            totalDays = (int) Math.ceil((double) selectedPlaces.size() / 2);
            if (totalDays == 0) totalDays = 1;
            trip.setEndDate(req.getStartDate().plusDays(totalDays - 1));
        }

        double totalCost = 0.0;
        // Pacing: How many places per day to spread them evenly
        int placesPerDay = (int) Math.ceil((double) selectedPlaces.size() / totalDays);
        if (placesPerDay == 0) placesPerDay = 1;

        List<Itinerary> itineraries = new ArrayList<>();
        int currentPlaceIdx = 0;

        for (int day = 1; day <= totalDays; day++) {
            if (currentPlaceIdx >= selectedPlaces.size()) break; // No more places to add

            Itinerary itin = new Itinerary();
            itin.setTrip(trip);
            itin.setDayNumber(day);
            itin.setDate(req.getStartDate().plusDays(day - 1));

            StringBuilder dailyDescription = new StringBuilder("Visit ");
            int addedToday = 0;
            
            while (addedToday < placesPerDay && currentPlaceIdx < selectedPlaces.size()) {
                Place p = selectedPlaces.get(currentPlaceIdx);
                totalCost += p.getEntryFee();
                
                if (addedToday > 0) dailyDescription.append(" and ");
                dailyDescription.append(p.getName());
                
                addedToday++;
                currentPlaceIdx++;
            }
            
            itin.setActivityDescription(dailyDescription.toString());
            itineraries.add(itin);
        }

        // Dummy hotel cost assumption (2000 per night)
        long nights = totalDays > 1 ? totalDays - 1 : 1;
        totalCost += (nights * 2000);
        
        trip.setTotalCost(totalCost);
        trip.setItineraries(itineraries);

        return tripRepository.save(trip);
    }
}
