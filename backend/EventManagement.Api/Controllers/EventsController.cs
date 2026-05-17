using System;
using System.Security.Claims;
using System.Threading.Tasks;
using EventManagement.Api.Data;
using EventManagement.Api.DTOs;
using EventManagement.Api.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Api.Controllers;

[ApiController]
[Route("api/events")]
public class EventsController : ControllerBase
{
    private readonly AppDbContext _db;

    public EventsController(AppDbContext db)
    {
        _db = db;
    }

    // ✅ PUBLIC — NO AUTH
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var events = await _db.Events
            .Include(e => e.TicketTypes)
            .OrderByDescending(e => e.Id)
            .ToListAsync();

        return Ok(events);
    }

    // ✅ PUBLIC — NO AUTH
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var ev = await _db.Events
            .Include(e => e.TicketTypes)
            .FirstOrDefaultAsync(e => e.Id == id);

        if (ev == null)
            return NotFound();

        return Ok(ev);
    }

    // ✅ AUTH REQUIRED
    [Authorize(Roles = "Organizer,Administrator")]
    [HttpPost]
    public async Task<IActionResult> Create(CreateEventDto dto)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        var ev = new Event
        {
            Title = dto.Title,
            Description = dto.Description,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate,
            LocationName = dto.LocationName,
            Latitude = dto.Latitude,
            Longitude = dto.Longitude,
            Capacity = dto.Capacity,
            Category = dto.Category,
            Status = Enum.Parse<EventStatus>(dto.Status, true),
            OrganizerUserId = userId!,
            TicketTypes = dto.TicketTypes.Select(t => new TicketType
            {
                Type = t.Type,
                Price = t.Price,
                Quantity = t.Quantity
            }).ToList()
        };

        _db.Events.Add(ev);
        await _db.SaveChangesAsync();

        return Ok(ev);
    }

    [Authorize(Roles = "Organizer,Administrator")]
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, CreateEventDto dto)
    {
        var ev = await _db.Events
            .Include(e => e.TicketTypes)
            .FirstOrDefaultAsync(e => e.Id == id);

        if (ev == null)
            return NotFound();

        ev.Title = dto.Title;
        ev.Description = dto.Description;
        ev.StartDate = dto.StartDate;
        ev.EndDate = dto.EndDate;
        ev.LocationName = dto.LocationName;
        ev.Latitude = dto.Latitude;
        ev.Longitude = dto.Longitude;
        ev.Capacity = dto.Capacity;
        ev.Category = dto.Category;
        ev.Status = Enum.Parse<EventStatus>(dto.Status, true);

        ev.TicketTypes.Clear();
        foreach (var t in dto.TicketTypes)
        {
            ev.TicketTypes.Add(new TicketType
            {
                Type = t.Type,
                Price = t.Price,
                Quantity = t.Quantity
            });
        }

        await _db.SaveChangesAsync();
        return Ok(ev);
    }

    [Authorize(Roles = "Organizer,Administrator")]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var ev = await _db.Events.FindAsync(id);
        if (ev == null)
            return NotFound();

        _db.Events.Remove(ev);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
