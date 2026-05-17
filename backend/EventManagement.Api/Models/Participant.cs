using System;

namespace EventManagement.Api.Models;

public class Participant
{
    public int Id { get; set; }
    public int EventId { get; set; }
    public string UserId { get; set; } = "";

    public int? TicketTypeId { get; set; }
    public DateTime RegistrationDate { get; set; } = DateTime.UtcNow;

    public bool Attendance { get; set; } = false;
}
