namespace EventManagement.Api.Models;

public enum TicketStatus { AVAILABLE, SOLD_OUT }

public class TicketType
{
    public int Id { get; set; }
    public int EventId { get; set; }
    public Event? Event { get; set; }

    public string Type { get; set; } = "";
    public decimal Price { get; set; }
    public int Quantity { get; set; }

    public TicketStatus Status { get; set; } = TicketStatus.AVAILABLE;
}
