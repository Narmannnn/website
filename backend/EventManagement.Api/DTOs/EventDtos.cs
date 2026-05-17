using System.Collections.Generic;
using System;

namespace EventManagement.Api.DTOs;

public record TicketTypeDto(string Type, decimal Price, int Quantity);

public record CreateEventDto(
    string Title,
    string Description,
    DateTime StartDate,
    DateTime EndDate,
    string LocationName,
    double? Latitude,
    double? Longitude,
    int Capacity,
    string Category,
    string Status,
    List<TicketTypeDto> TicketTypes
);
