using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Cors;
using Microsoft.AspNetCore.Mvc;
using projektServer.Interfaces;
using projektServer.Services;
using Microsoft.EntityFrameworkCore;
using projektServer.Models.ManagerModels.DTO;

namespace projektServer.Controllers
{
    [Route("api/[controller]")]
    [EnableCors("CorsPolicy")]
    [ApiController]
    public class ManagerController : ControllerBase
    {
        private readonly IManagerService _managerService;

        public ManagerController(IManagerService managerService)
        {
            _managerService = managerService;
        }

        [HttpGet("GetAllUsersWithRoles")]
        public async Task<ActionResult<List<UserDto>>> GetAllUsersWithRoles()
        {
            var userDtos = await _managerService.GetAllUsersWithRolesAsync();
            return Ok(userDtos);
        }

        [HttpPost("RevokeAccess")]
        public async Task<ActionResult> RevokeAccess([FromBody] RevokeAccessRequest request)
        {
            await _managerService.RevokeAccessAsync(request.UserId);
            return Ok();
        }

        [HttpGet("GetOwnProfile")]
        public async Task<ActionResult<UserDto>> GetOwnProfile([FromQuery] int userId)
        {
            var userDto = await _managerService.GetUserProfileAsync(userId);
            if (userDto == null)
            {
                return NotFound();
            }
            return Ok(userDto);
        }







        [HttpGet("GetServiceFrequency")]
        public async Task<ActionResult<IEnumerable<ServiceFrequencyDto>>> GetServiceFrequency([FromQuery] DateTime startDate, [FromQuery] DateTime endDate)
        {
            var serviceFrequency = await _managerService.GetServiceFrequencyAsync(startDate, endDate);
            return Ok(serviceFrequency);
        }

        [HttpGet("GetDoctorLoadPercentage")]
        public async Task<ActionResult<IEnumerable<DoctorLoadDto>>> GetDoctorLoadPercentage([FromQuery] DateTime startDate, [FromQuery] DateTime endDate)
        {
            var doctorLoad = await _managerService.GetDoctorLoadPercentageAsync(startDate, endDate);
            return Ok(doctorLoad);
        }

        [HttpGet("GetDoctorPopularity")]
        public async Task<ActionResult<IEnumerable<DoctorPopularityDto>>> GetDoctorPopularity([FromQuery] DateTime startDate, [FromQuery] DateTime endDate)
        {
            var doctorPopularity = await _managerService.GetDoctorPopularityAsync(startDate, endDate);
            return Ok(doctorPopularity);
        }


    }
    public class RevokeAccessRequest
    {
        public int UserId { get; set; }
    }
}
