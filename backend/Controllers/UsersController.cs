using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using projektServer.Interfaces;
using projektServer.Models;
using projektServer.Models.Context;
using projektServer.Services;

namespace projektServer.Controllers
{
    [Route("api/[controller]")]
    [EnableCors("CorsPolicy")]
    [ApiController]
    public class UsersController : ControllerBase
    {

        private readonly PrimeContext _primeContext;
        //private readonly IUserService _userService;
        private readonly IPasswordHasher<User> _passwordHasher;

        public UsersController( IPasswordHasher<User> passwordHasher, PrimeContext primeContext)
        {
            
            _passwordHasher = passwordHasher;
            _primeContext = primeContext;
        }

        [HttpPost]
        [Route("Login")]
        public async Task<ActionResult<int>> Login(LoginModel login)
        {
            try
            {
                // Найти пользователя по email
                var user = await _primeContext.Users.FirstOrDefaultAsync(e => e.Email == login.Email);

                // Проверить, существует ли пользователь и активен ли он
                if (user == null || !user.IsActive)
                {
                    return -1; // Пользователь не найден или не активен
                }

                // Проверить пароль
                var result = _passwordHasher.VerifyHashedPassword(user, user.Password, login.Password);
                if (result == PasswordVerificationResult.Success)
                {
                    return user.RoleID; // Возвращаем RoleID пользователя
                }
                else
                {
                    return -1; // Неверный пароль
                }
            }
            catch (Exception ex)
            {
                // Логировать ошибку для отладки
                Console.WriteLine($"An error occurred during login: {ex.Message}");
                return StatusCode(500, "Internal server error");
            }
        }
    }
    }
