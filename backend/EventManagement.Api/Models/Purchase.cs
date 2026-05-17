using System;

namespace EventManagement.Api.Models;

public enum PurchaseStatus { PENDING, COMPLETED }

public class Purchase
{
    public int Id { get; set; }

    public int TicketTypeId { get; set; }
    public TicketType? TicketType { get; set; }

    public string UserId { get; set; } = "";

    public int Quantity { get; set; }
    public decimal TotalAmount { get; set; }
    public DateTime PurchaseDate { get; set; } = DateTime.UtcNow;

    public PurchaseStatus Status { get; set; } = PurchaseStatus.PENDING;

    // store QR payload/ticket code later
    public string Code { get; set; } = Guid.NewGuid().ToString("N");
}
