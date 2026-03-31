package com.tourist.backend.dto;

import java.time.LocalDate;
import java.util.List;

public class TripRequestDTO {
    private Long destinationId;
    private List<Long> placeIds;
    private Long hotelId;
    private LocalDate startDate;
    private LocalDate endDate;
    private Long userId;

    public TripRequestDTO() {}

    public Long getDestinationId() { return destinationId; }
    public void setDestinationId(Long destinationId) { this.destinationId = destinationId; }
    public List<Long> getPlaceIds() { return placeIds; }
    public void setPlaceIds(List<Long> placeIds) { this.placeIds = placeIds; }
    public Long getHotelId() { return hotelId; }
    public void setHotelId(Long hotelId) { this.hotelId = hotelId; }
    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }
    public LocalDate getEndDate() { return endDate; }
    public void setEndDate(LocalDate endDate) { this.endDate = endDate; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}
