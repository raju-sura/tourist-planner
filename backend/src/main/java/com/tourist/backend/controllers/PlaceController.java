package com.tourist.backend.controllers;

import com.tourist.backend.models.Place;
import com.tourist.backend.repositories.PlaceRepository;
import com.tourist.backend.dto.PlaceDTO;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/places")
public class PlaceController {

    @Autowired private PlaceRepository placeRepository;

    @GetMapping
    public List<PlaceDTO> getAllPlaces() {
        return placeRepository.findAll().stream().map(place -> {
            PlaceDTO dto = new PlaceDTO();
            dto.setId(place.getId());
            dto.setName(place.getName());
            dto.setLatitude(place.getLatitude());
            dto.setLongitude(place.getLongitude());
            dto.setDescription(place.getDescription());
            dto.setImageUrl(place.getImageUrl());
            if (place.getDestination() != null) {
                dto.setState(place.getDestination().getName());
            }
            return dto;
        }).collect(Collectors.toList());
    }
}
