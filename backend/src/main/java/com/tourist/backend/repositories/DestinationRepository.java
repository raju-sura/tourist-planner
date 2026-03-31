package com.tourist.backend.repositories;

import com.tourist.backend.models.Destination;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;
import java.util.Optional;

public interface DestinationRepository extends JpaRepository<Destination, Long> {

    // Force-load all places with a JOIN FETCH so they're never lazy/null
    @Query("SELECT DISTINCT d FROM Destination d LEFT JOIN FETCH d.places")
    List<Destination> findAllWithPlaces();

    // Check if a state already exists by name
    Optional<Destination> findByName(String name);
}
