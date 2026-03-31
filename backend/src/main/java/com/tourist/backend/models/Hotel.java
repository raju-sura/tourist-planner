package com.tourist.backend.models;
import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
public class Hotel {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private Double costPerNight;

    @ManyToOne @JoinColumn(name = "destination_id")
    @JsonIgnore
    private Destination destination;

    public Hotel() {}
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Double getCostPerNight() { return costPerNight; }
    public void setCostPerNight(Double costPerNight) { this.costPerNight = costPerNight; }
    public Destination getDestination() { return destination; }
    public void setDestination(Destination destination) { this.destination = destination; }
}
