namespace EventManagement.Api.DTOs;

public record RegisterDto(string Email, string Password, string Role); // role: Participant/Organizer/Admin
public record LoginDto(string Email, string Password);
public record AuthResponseDto(string Token);
