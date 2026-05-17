using System.Threading.Tasks;
using EventManagement.Api.Auth;
using EventManagement.Api.DTOs;
using EventManagement.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace EventManagement.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly UserManager<AppUser> _users;
    private readonly RoleManager<IdentityRole> _roles;
    private readonly JwtTokenService _jwt;

    public AuthController(
        UserManager<AppUser> users,
        RoleManager<IdentityRole> roles,
        JwtTokenService jwt)
    {
        _users = users;
        _roles = roles;
        _jwt = jwt;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto dto)
    {
        var email = dto.Email.Trim().ToLower();

        if (!await _roles.RoleExistsAsync(dto.Role))
            return BadRequest("Role does not exist");

        var user = new AppUser
        {
            UserName = email,
            Email = email
        };

        var result = await _users.CreateAsync(user, dto.Password);
        if (!result.Succeeded)
            return BadRequest(result.Errors);

        await _users.AddToRoleAsync(user, dto.Role);

        var token = await _jwt.CreateTokenAsync(user);
        return Ok(new AuthResponseDto(token));
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var email = dto.Email.Trim().ToLower();
        var user = await _users.FindByEmailAsync(email);

        if (user == null)
            return Unauthorized();

        if (!await _users.CheckPasswordAsync(user, dto.Password))
            return Unauthorized();

        var token = await _jwt.CreateTokenAsync(user);
        return Ok(new AuthResponseDto(token));
    }
}
