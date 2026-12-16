using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;
using projektServer.Services;
using System.Security.Claims;

namespace projektServer.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    
    public class AccountController : ControllerBase
    {
        private JWTSettings _jwtSettings;


        public AccountController(IOptions<JWTSettings> optAccess)
        {
            _jwtSettings = optAccess.Value;
        }

        [HttpGet("GetToken")]
        public string GetToken()
        {
            List<Claim> claims = new List<Claim>();

            return "";
        }
    }
}
