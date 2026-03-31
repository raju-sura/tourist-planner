package com.tourist.backend.controllers;

import com.tourist.backend.models.Destination;
import com.tourist.backend.repositories.DestinationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/destinations")
public class DestinationController {

    @Autowired
    private DestinationRepository destinationRepository;

    @GetMapping
    public List<Destination> getAllDestinations() {
        // Use JOIN FETCH to ensure places are loaded in the same query
        return destinationRepository.findAllWithPlaces();
    }
}
