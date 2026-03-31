package com.tourist.backend.models;
import jakarta.persistence.*;
import java.util.List;

@Entity
public class Destination {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String description;
    private String country;
    @OneToMany(mappedBy = "destination", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<Place> places;
    @OneToMany(mappedBy = "destination", cascade = CascadeType.ALL)
    private List<Hotel> hotels;

    public Destination() {}
    public Destination(Long id, String name, String description, String country, List<Place> places, List<Hotel> hotels) {
        this.id = id; this.name = name; this.description = description; this.country = country; this.places = places; this.hotels = hotels;
    }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getCountry() { return country; }
    public void setCountry(String country) { this.country = country; }
    public List<Place> getPlaces() { return places; }
    public void setPlaces(List<Place> places) { this.places = places; }
    public List<Hotel> getHotels() { return hotels; }
    public void setHotels(List<Hotel> hotels) { this.hotels = hotels; }
}
