using System.Collections.Generic;
using System;

namespace EventManagement.Api.Models;

public enum EventStatus { DRAFT, PUBLISHED, COMPLETED }

public class Event
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }

    public string LocationName { get; set; } = "";
    public double? Latitude { get; set; }
    public double? Longitude { get; set; }

    public int Capacity { get; set; }
    public string Category { get; set; } = ""; // events/cinema/sport/...

    public EventStatus Status { get; set; } = EventStatus.DRAFT;

    public string OrganizerUserId { get; set; } = "";
    public ICollection<TicketType> TicketTypes { get; set; } = new List<TicketType>();
}
